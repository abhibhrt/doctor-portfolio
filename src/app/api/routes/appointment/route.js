import {
    bookAppointment,
    getAllAppointments
} from '@/app/api/controllers/appointment.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export const POST = withDatabase((request) => bookAppointment(request));

export async function GET(request) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => getAllAppointments())();
}
