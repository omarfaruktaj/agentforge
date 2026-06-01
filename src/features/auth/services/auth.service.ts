import { hash, compare } from "bcryptjs";
import { db } from "@/lib/db";
import { ROLES } from "@/features/auth/permissions/roles";
import {
  ConflictError,
  AuthenticationError,
  NotFoundError,
  ValidationError,
} from "@/server/api/errors";

const SALT_ROUNDS = 12;

export async function register(email: string, name: string, password: string) {
  const existingUser = await db.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new ConflictError("An account with this email already exists");
  }

  const hashedPassword = await hash(password, SALT_ROUNDS);

  const user = await db.user.create({
    data: {
      email,
      name,
      password: hashedPassword,
    },
  });

  const userRole = await db.role.findUnique({
    where: { name: ROLES.USER },
  });

  if (userRole) {
    await db.userRole.create({
      data: {
        userId: user.id,
        roleId: userRole.id,
      },
    });
  } else {
    const createdRole = await db.role.create({
      data: {
        name: ROLES.USER,
        description: "Default user role",
        permissions: "projects:read,organizations:read",
      },
    });
    await db.userRole.create({
      data: {
        userId: user.id,
        roleId: createdRole.id,
      },
    });
  }

  const verificationToken = crypto.randomUUID();
  await db.verificationToken.create({
    data: {
      identifier: email,
      token: verificationToken,
      expires: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    },
  });

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    verificationToken,
  };
}

export async function login(email: string, password: string) {
  const user = await db.user.findUnique({
    where: { email },
    include: {
      userRoles: {
        include: {
          role: true,
        },
      },
    },
  });

  if (!user || !user.password) {
    throw new AuthenticationError("Invalid email or password");
  }

  if (user.deletedAt) {
    throw new AuthenticationError("This account has been deactivated");
  }

  const isPasswordValid = await compare(password, user.password);
  if (!isPasswordValid) {
    throw new AuthenticationError("Invalid email or password");
  }

  const roles = user.userRoles.map((ur: typeof user.userRoles[number]) => ur.role.name);
  const permissions = [
    ...new Set(
      user.userRoles.flatMap((ur: typeof user.userRoles[number]) =>
        ur.role.permissions.split(",").filter(Boolean)
      )
    ),
  ];

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    image: user.image,
    role:
      roles.includes(ROLES.SUPER_ADMIN)
        ? ROLES.SUPER_ADMIN
        : roles.includes(ROLES.ADMIN)
          ? ROLES.ADMIN
          : roles.includes(ROLES.MANAGER)
            ? ROLES.MANAGER
            : ROLES.USER,
    permissions,
  };
}

export async function verifyEmail(token: string) {
  const verificationToken = await db.verificationToken.findUnique({
    where: { token },
  });

  if (!verificationToken) {
    throw new ValidationError("Invalid or expired verification token");
  }

  if (verificationToken.expires < new Date()) {
    await db.verificationToken.delete({
      where: { token },
    });
    throw new ValidationError("Verification token has expired");
  }

  const user = await db.user.findUnique({
    where: { email: verificationToken.identifier },
  });

  if (!user) {
    throw new NotFoundError("User");
  }

  await db.user.update({
    where: { id: user.id },
    data: { emailVerified: new Date() },
  });

  await db.verificationToken.delete({
    where: { token },
  });

  return { success: true, email: user.email };
}

export async function resetPassword(email: string) {
  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user) {
    return { success: true };
  }

  const resetToken = crypto.randomUUID();
  await db.verificationToken.create({
    data: {
      identifier: `reset-password:${email}`,
      token: resetToken,
      expires: new Date(Date.now() + 1 * 60 * 60 * 1000), // 1 hour
    },
  });

  return { success: true, resetToken };
}

export async function updatePassword(token: string, newPassword: string) {
  const verificationToken = await db.verificationToken.findUnique({
    where: { token },
  });

  if (!verificationToken) {
    throw new ValidationError("Invalid or expired reset token");
  }

  if (!verificationToken.identifier.startsWith("reset-password:")) {
    throw new ValidationError("Invalid reset token");
  }

  if (verificationToken.expires < new Date()) {
    await db.verificationToken.delete({
      where: { token },
    });
    throw new ValidationError("Reset token has expired");
  }

  const email = verificationToken.identifier.replace("reset-password:", "");

  const user = await db.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new NotFoundError("User");
  }

  const hashedPassword = await hash(newPassword, SALT_ROUNDS);

  await db.user.update({
    where: { id: user.id },
    data: { password: hashedPassword },
  });

  await db.verificationToken.delete({
    where: { token },
  });

  return { success: true };
}

export async function handleOAuthCallback(
  email: string,
  name: string,
  image?: string | null,
  provider?: string
) {
  let user = await db.user.findUnique({
    where: { email },
    include: {
      userRoles: {
        include: {
          role: true,
        },
      },
    },
  });

  if (!user) {
    user = await db.user.create({
      data: {
        email,
        name,
        image: image ?? null,
        emailVerified: new Date(),
      },
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });

    const userRole = await db.role.findUnique({
      where: { name: ROLES.USER },
    });

    if (userRole) {
      await db.userRole.create({
        data: {
          userId: user.id,
          roleId: userRole.id,
        },
      });
    }

    user = await db.user.findUnique({
      where: { id: user.id },
      include: {
        userRoles: {
          include: {
            role: true,
          },
        },
      },
    });
  }

  if (provider) {
    await db.auditLog.create({
      data: {
        userId: user!.id,
        action: "oauth_signin",
        resource: "auth",
        details: JSON.stringify({ provider }),
      },
    });
  }

  return user;
}
