import { NextResponse } from 'next/server';
import Appointment from '../models/appointment.model';
import { appointmentValidation } from '../validators/appointment.validation';
import { validateRequestBody } from '../middlewares/validator.middleware';

/**
 * POST → Book Appointment
 */
export async function bookAppointment(req) {
    try {
        const { data, response } = await validateRequestBody(req, appointmentValidation);
        if (response) return response;

        const { name, phone, email, date, type } = data;
        const appointmentDate = new Date(date);
        appointmentDate.setUTCHours(0, 0, 0, 0);

        const startOfDay = new Date(appointmentDate);
        const endOfDay = new Date(appointmentDate);
        endOfDay.setUTCHours(23, 59, 59, 999);

        const existing = await Appointment.findOne({
            email,
            date: { $gte: startOfDay, $lte: endOfDay }
        });

        if (existing) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'Only one demo appointment can be submitted per email each day'
                },
                { status: 429 }
            );
        }

        await Appointment.create({
            name,
            phone,
            email,
            date: appointmentDate,
            type
        });

        return NextResponse.json(
            {
                success: true,
                message: 'Demo appointment submitted successfully'
            },
            { status: 201 }
        );

    } catch (error) {
        console.error('book appointment error:', error);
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

    } catch (error) {
        console.error('get appointments error:', error);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}