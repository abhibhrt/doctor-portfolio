import { z } from 'zod';

export const appointmentValidation = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'name must be at least 2 characters')
        .max(100, 'name must be less than 100 characters'),
    phone: z
        .string()
        .trim()
        .regex(/^\+?[1-9]\d{1,14}$/, 'please provide a valid phone number'),
    email: z.string().trim().email('please provide a valid email address').toLowerCase(),
    date: z.coerce
        .date()
        .refine(d => {
            const today = new Date();
            today.setUTCHours(0, 0, 0, 0);
            return d >= today;
        }, {
            message: 'appointment date must be today or in the future'
        }),
    type: z.enum(['consultation', 'preventive-health', 'routine-checkup', 'follow-up'])
});