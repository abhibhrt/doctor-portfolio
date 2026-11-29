import { z } from 'zod';

export const adminValidation = z.object({
    username: z
        .string()
        .trim()
        .min(3, 'username must be at least 3 characters long')
        .max(50, 'username must be less than 50 characters')
        .toLowerCase(),
    password: z
        .string()
        .min(8, 'password must be at least 8 characters long')
        .max(100, 'password must be less than 100 characters'),
    role: z.enum(['admin']).default('admin')
});

export const passwordUpdateValidation = z.object({
    oldPassword: z.string().min(1, 'current password is required').max(100),
    newPassword: z.string().min(8, 'new password must be at least 8 characters long').max(100)
});