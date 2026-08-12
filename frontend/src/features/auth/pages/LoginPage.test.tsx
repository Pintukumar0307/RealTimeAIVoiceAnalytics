import { describe, expect, it } from "vitest";
import { loginSchema } from "../schemas/authSchemas";

describe("login schema", () => {
  it("rejects invalid credentials shape", () => {
    expect(loginSchema.safeParse({ email: "bad", password: "x" }).success).toBe(false);
  });
  it("accepts valid credentials shape", () => {
    expect(loginSchema.safeParse({ email: "user@example.com", password: "password123" }).success).toBe(true);
  });
});
