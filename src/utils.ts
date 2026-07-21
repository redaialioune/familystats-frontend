import { z } from "zod";

const usernameSchema = z.string()
   .trim()
   .min(4, "Username must be atleast 4 characters")
   .regex(/^[a-z]+$/, "Username must only contain lowercase alphabetic characters.");

export function validateUsername(username: string): string[] | undefined {
  const parsed = usernameSchema.safeParse(username);
  if (!parsed.success) return parsed.error.issues.map(x => x.message);
  return undefined;
}