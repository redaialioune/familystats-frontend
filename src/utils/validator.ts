import { z } from "zod";

// SCHEMAS //
const usernameSchema = z.string()
   .trim()
   .min(4, "Username must be atleast 4 characters")
   .regex(/^[a-z]+$/, "Username must only contain lowercase alphabetic characters.");

const emailSchema = z.string()
  .min(6, "Email must be atleast 5 characters")
  .regex(/^[a-z0-9]+@[a-z]+\.[a-z]+(\.[a-z]+)?$/, "Incorrect email.");

const passwordSchema = z.string()
  .min(4, "Password must be atleast 4 characters");
//        //

function validate(data: string, schema: z.ZodString): string[] | undefined {
  const parsed = schema.safeParse(data);
  if (!parsed.success) return parsed.error.issues.map(x => x.message);
  return undefined;
}

export function validateUsername(username: string): string[] | undefined {
  return validate(username, usernameSchema);
}

export function validateEmail(email: string): string[] | undefined {
  return validate(email, emailSchema);
}

export function validatePassword(password: string): string[] | undefined {
  return validate(password, passwordSchema);
}