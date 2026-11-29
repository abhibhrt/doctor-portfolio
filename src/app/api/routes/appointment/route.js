import {
    bookAppointment,
    getAllAppointments
} from '@/app/api/controllers/appointment.controller';
import dbConnect from '../../lib/db.connect';


export async function POST(req) {
    await dbConnect();
    return bookAppointment(req);
}

export async function GET() {
    await dbConnect();
    return getAllAppointments();
}