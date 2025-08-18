import { z } from 'zod';

/**
 * Email validation schema
 */
export const emailSchema = z.string().email('Invalid email address');

/**
 * Password validation schema
 */
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number');

/**
 * Username validation schema
 */
export const usernameSchema = z
  .string()
  .min(3, 'Username must be at least 3 characters')
  .max(20, 'Username must be less than 20 characters')
  .regex(/^[a-zA-Z0-9_-]+$/, 'Username can only contain letters, numbers, underscores, and hyphens');

/**
 * Validate email
 */
export function validateEmail(email: string): { isValid: boolean; error?: string } {
  try {
    emailSchema.parse(email);
    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: error instanceof z.ZodError ? error.errors[0].message : 'Invalid email' };
  }
}

/**
 * Validate password
 */
export function validatePassword(password: string): { isValid: boolean; error?: string } {
  try {
    passwordSchema.parse(password);
    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: error instanceof z.ZodError ? error.errors[0].message : 'Invalid password' };
  }
}

/**
 * Validate username
 */
export function validateUsername(username: string): { isValid: boolean; error?: string } {
  try {
    usernameSchema.parse(username);
    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: error instanceof z.ZodError ? error.errors[0].message : 'Invalid username' };
  }
}

/**
 * Generate validation error message
 */
export function getValidationError(field: string, value: any, schema: z.ZodSchema): string | null {
  try {
    schema.parse(value);
    return null;
  } catch (error) {
    if (error instanceof z.ZodError) {
      return error.errors[0].message;
    }
    return `${field} is invalid`;
  }
}
