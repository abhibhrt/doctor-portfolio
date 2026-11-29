import { NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.model';
import { adminValidation, passwordUpdateValidation } from '../validators/admin.validation';
import { validateRequestBody } from '../middlewares/validator.middleware';

/**
 * POST → Admin Login
 */
export async function loginAdmin(req) {
    try {
        const { data, response } = await validateRequestBody(req, adminValidation);
        if (response) return response;

        const admin = await Admin.findOne({ username: data.username });
        if (!admin) {
            return NextResponse.json(
                { success: false, message: 'Invalid username or password' },
                { status: 401 }
            );
        }

        const valid = await admin.verifyPassword(data.password);
        if (!valid) {
            return NextResponse.json(
                { success: false, message: 'Invalid username or password' },
                { status: 401 }
            );
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error('JWT_SECRET is not configured');
            return NextResponse.json(
                { success: false, message: 'Authentication is unavailable' },
                { status: 503 }
            );
        }

        const token = jwt.sign(
            {
                id: admin._id.toString(),
                username: admin.username,
                role: admin.role
            },
            secret,
            { expiresIn: '1h', algorithm: 'HS256' }
        );

        return NextResponse.json(
            {
                success: true,
                message: 'login successful',
                token
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('login error:', error);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}

/**
 * PUT → Update Admin Password
 */
export async function updateAdminPassword(req, authenticatedAdmin) {
    try {
        const { data, response } = await validateRequestBody(req, passwordUpdateValidation);
        if (response) return response;

        const admin = await Admin.findById(authenticatedAdmin.id);
        if (!admin) {
            return NextResponse.json(
                { success: false, message: 'Admin account not found' },
                { status: 401 }
            );
        }

        const valid = await admin.verifyPassword(data.oldPassword);
        if (!valid) {
            return NextResponse.json(
                { success: false, message: 'invalid credentials' },
                { status: 401 }
            );
        }

        admin.password = data.newPassword;
        await admin.save();

        return NextResponse.json(
            { success: true, message: 'password updated successfully' },
            { status: 200 }
        );

    } catch (error) {
        console.error('update password error:', error);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}