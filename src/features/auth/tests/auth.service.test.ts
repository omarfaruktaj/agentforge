import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("bcryptjs", () => ({
  hash: vi.fn().mockResolvedValue("hashed-password"),
  compare: vi.fn().mockResolvedValue(true),
}));

vi.mock("@/lib/db", () => ({
  db: {
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
    },
    role: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    userRole: {
      create: vi.fn(),
    },
    verificationToken: {
      findUnique: vi.fn(),
      create: vi.fn(),
      delete: vi.fn(),
    },
    auditLog: {
      create: vi.fn(),
    },
  },
}));

import { hash, compare } from "bcryptjs";
import { db } from "@/lib/db";
import { register, login, verifyEmail, resetPassword, updatePassword } from "../../services/auth.service";

describe("Auth Service - register", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should register a new user with valid data", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce(null);
    vi.mocked(db.user.create).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
      name: "Test User",
      password: "hashed-password",
    } as never);
    vi.mocked(db.role.findUnique).mockResolvedValueOnce({
      id: "role-1",
      name: "user",
      description: "Default user role",
      permissions: "projects:read",
      createdAt: new Date(),
      updatedAt: new Date(),
    } as never);
    vi.mocked(db.userRole.create).mockResolvedValueOnce({} as never);
    vi.mocked(db.verificationToken.create).mockResolvedValueOnce({} as never);

    const result = await register("test@example.com", "Test User", "password123");

    expect(result.user.email).toBe("test@example.com");
    expect(result.user.name).toBe("Test User");
    expect(hash).toHaveBeenCalledWith("password123", 12);
  });

  it("should throw if email already exists", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "existing-user",
      email: "existing@example.com",
    } as never);

    await expect(
      register("existing@example.com", "Test", "password123")
    ).rejects.toThrow("An account with this email already exists");
  });
});

describe("Auth Service - login", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should login with valid credentials", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
      name: "Test User",
      password: "hashed-password",
      deletedAt: null,
      userRoles: [
        {
          role: {
            name: "user",
            permissions: "projects:read",
          },
        },
      ],
    } as never);
    vi.mocked(compare).mockResolvedValueOnce(true as never);

    const result = await login("test@example.com", "password123");

    expect(result.email).toBe("test@example.com");
    expect(result.role).toBe("user");
  });

  it("should throw with invalid email", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce(null);

    await expect(
      login("nonexistent@example.com", "password123")
    ).rejects.toThrow("Invalid email or password");
  });

  it("should throw with invalid password", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
      name: "Test User",
      password: "hashed-password",
      deletedAt: null,
      userRoles: [],
    } as never);
    vi.mocked(compare).mockResolvedValueOnce(false as never);

    await expect(
      login("test@example.com", "wrongpassword")
    ).rejects.toThrow("Invalid email or password");
  });

  it("should throw if account is deactivated", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
      name: "Test User",
      password: "hashed-password",
      deletedAt: new Date(),
      userRoles: [],
    } as never);

    await expect(
      login("test@example.com", "password123")
    ).rejects.toThrow("This account has been deactivated");
  });
});

describe("Auth Service - verifyEmail", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should verify email with valid token", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce({
      identifier: "test@example.com",
      token: "valid-token",
      expires: new Date(Date.now() + 86400000),
    } as never);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
    } as never);
    vi.mocked(db.user.update).mockResolvedValueOnce({} as never);
    vi.mocked(db.verificationToken.delete).mockResolvedValueOnce({} as never);

    const result = await verifyEmail("valid-token");
    expect(result.success).toBe(true);
  });

  it("should throw with invalid token", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce(null);

    await expect(verifyEmail("invalid-token")).rejects.toThrow(
      "Invalid or expired verification token"
    );
  });

  it("should throw with expired token", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce({
      identifier: "test@example.com",
      token: "expired-token",
      expires: new Date(Date.now() - 1000),
    } as never);
    vi.mocked(db.verificationToken.delete).mockResolvedValueOnce({} as never);

    await expect(verifyEmail("expired-token")).rejects.toThrow(
      "Verification token has expired"
    );
  });
});

describe("Auth Service - resetPassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return success even if user does not exist", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce(null);

    const result = await resetPassword("nonexistent@example.com");
    expect(result.success).toBe(true);
  });

  it("should create reset token for existing user", async () => {
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
    } as never);
    vi.mocked(db.verificationToken.create).mockResolvedValueOnce({} as never);

    const result = await resetPassword("test@example.com");
    expect(result.success).toBe(true);
  });
});

describe("Auth Service - updatePassword", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should update password with valid reset token", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce({
      identifier: "reset-password:test@example.com",
      token: "valid-reset-token",
      expires: new Date(Date.now() + 3600000),
    } as never);
    vi.mocked(db.user.findUnique).mockResolvedValueOnce({
      id: "user-1",
      email: "test@example.com",
    } as never);
    vi.mocked(db.user.update).mockResolvedValueOnce({} as never);
    vi.mocked(db.verificationToken.delete).mockResolvedValueOnce({} as never);

    const result = await updatePassword("valid-reset-token", "newpassword123");
    expect(result.success).toBe(true);
  });

  it("should throw with invalid reset token", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce(null);

    await expect(
      updatePassword("invalid-token", "newpassword123")
    ).rejects.toThrow("Invalid or expired reset token");
  });

  it("should throw with non-reset token identifier", async () => {
    vi.mocked(db.verificationToken.findUnique).mockResolvedValueOnce({
      identifier: "test@example.com",
      token: "wrong-type-token",
      expires: new Date(Date.now() + 3600000),
    } as never);

    await expect(
      updatePassword("wrong-type-token", "newpassword123")
    ).rejects.toThrow("Invalid reset token");
  });
});
