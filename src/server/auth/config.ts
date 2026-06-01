import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { compare } from "bcryptjs";
import { db } from "@/lib/db";
import { ROLES } from "@/features/auth/permissions/roles";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Email and Password",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "name@example.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and password are required");
        }

        const user = await db.user.findUnique({
          where: { email: credentials.email },
          include: {
            userRoles: {
              include: {
                role: true,
              },
            },
          },
        });

        if (!user || !user.password) {
          throw new Error("Invalid email or password");
        }

        if (user.deletedAt) {
          throw new Error("This account has been deactivated");
        }

        const isPasswordValid = await compare(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error("Invalid email or password");
        }

        const roles = user.userRoles.map((ur) => ur.role.name);
        const primaryRole = roles.includes(ROLES.SUPER_ADMIN)
          ? ROLES.SUPER_ADMIN
          : roles.includes(ROLES.ADMIN)
            ? ROLES.ADMIN
            : roles.includes(ROLES.MANAGER)
              ? ROLES.MANAGER
              : ROLES.USER;

        const allPermissions = user.userRoles.flatMap(
          (ur) => ur.role.permissions.split(",").filter(Boolean) as string[]
        );

        return {
          id: user.id,
          email: user.email,
          name: user.name ?? "",
          image: user.image ?? undefined,
          role: primaryRole,
          permissions: [...new Set(allPermissions)],
        };
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID ?? "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET ?? "",
    }),
  ],

  pages: {
    signIn: "/login",
    signOut: "/login",
    error: "/error",
    verifyRequest: "/verify",
    newUser: "/register",
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
    updateAge: 24 * 60 * 60, // 24 hours
  },

  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
        token.role = (user.role as string) ?? ROLES.USER;
        token.permissions =
          (user.permissions as string[]) ?? [];
      }

      if (account?.provider === "google" || account?.provider === "github") {
        const existingUser = await db.user.findUnique({
          where: { email: token.email ?? "" },
          include: {
            userRoles: {
              include: {
                role: true,
              },
            },
          },
        });

        if (existingUser) {
          token.id = existingUser.id;
          const roles = existingUser.userRoles.map((ur) => ur.role.name);
          token.role = roles.includes(ROLES.SUPER_ADMIN)
            ? ROLES.SUPER_ADMIN
            : roles.includes(ROLES.ADMIN)
              ? ROLES.ADMIN
              : roles.includes(ROLES.MANAGER)
                ? ROLES.MANAGER
                : ROLES.USER;
          token.permissions = [
            ...new Set(
              existingUser.userRoles.flatMap((ur) =>
                ur.role.permissions.split(",").filter(Boolean)
              )
            ),
          ];
        }
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.permissions = token.permissions as string[];
      }
      return session;
    },

    async signIn({ user, account, profile }) {
      if (
        account?.provider === "google" ||
        account?.provider === "github"
      ) {
        const email = user.email ?? profile?.email;
        if (!email) {
          return false;
        }

        const existingUser = await db.user.findUnique({
          where: { email },
        });

        if (!existingUser) {
          const newUser = await db.user.create({
            data: {
              email,
              name: user.name ?? profile?.name ?? "",
              image: user.image ?? "",
              emailVerified: new Date(),
            },
          });

          const userRole = await db.role.findUnique({
            where: { name: ROLES.USER },
          });

          if (userRole) {
            await db.userRole.create({
              data: {
                userId: newUser.id,
                roleId: userRole.id,
              },
            });
          }

          user.id = newUser.id;
        } else {
          if (existingUser.deletedAt) {
            return false;
          }
          user.id = existingUser.id;
        }
      }

      return true;
    },
  },

  debug: process.env.NODE_ENV === "development",
};
