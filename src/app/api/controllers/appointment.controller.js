import { NextResponse } from 'next/server';
import Appointment from '../models/appointment.model';

/**
 * POST → Book Appointment
 */
export async function bookAppointment(req) {
    try {
        const { name, phone, email, date, type, message } = await req.json();

        const appointmentDate = new Date(date);

        const startOfDay = new Date(appointmentDate);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(appointmentDate);
        endOfDay.setHours(23, 59, 59, 999);

        const existing = await Appointment.findOne({
            email,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        if (existing) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'you can only book one appointment per day'
                },
                { status: 429 }
            );
        }

        const appt = await Appointment.create({
            name,
            phone,
            email,
            date: appointmentDate,
            type,
            message
        });

        return NextResponse.json(
            {
                success: true,
                message: 'appointment booked',
                appointment: appt
            },
            { status: 201 }
        );

    } catch (err) {
        console.error('book appointment error:', err.message);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}


/**
 * GET → Get All Appointments
 */
export async function getAllAppointments() {
    try {
        const appointments = await Appointment
            .find()
            .sort({ date: 1 });

        return NextResponse.json(
            { success: true, data: appointments },
            { status: 200 }
        );

    } catch (err) {
        console.error('get appointments error:', err.message);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}