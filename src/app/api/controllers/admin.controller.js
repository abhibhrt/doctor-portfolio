import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/admin.model';
import dbConnect from '@/app/api/lib/db.connect';

/**
 * POST → Admin Login
 */
export async function loginAdmin(req) {
    try {
        await dbConnect();

        const { username, password } = await req.json();

        if (!username || !password) {
            return NextResponse.json(
                { success: false, message: 'username and password required' },
                { status: 400 }
            );
        }

        const admin = await Admin.findOne({ username });
        if (!admin) {
            return NextResponse.json(
                { success: false, message: 'admin not found' },
                { status: 404 }
            );
        }

        const valid = await admin.verifyPassword(password);
        if (!valid) {
            return NextResponse.json(
                { success: false, message: 'wrong password' },
                { status: 401 }
            );
        }

        const token = jwt.sign(
            {
                id: admin._id,
                username: admin.username,
                role: admin.role
            },
            process.env.NEXT_PUBLIC_JWT_SECRET,
            { expiresIn: '7d' }
        );

        return NextResponse.json(
            {
                success: true,
                message: 'login successful',
                token
            },
            { status: 200 }
        );

    } catch (err) {
        console.error('login error:', err.message);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}

/**
 * PUT → Update Admin Password
 */
export async function updateAdminPassword(req) {
    try {
        await dbConnect();

        const { username, oldPassword, newPassword } = await req.json();

        if (!username || !oldPassword || !newPassword) {
            return NextResponse.json(
                { success: false, message: 'invalid request' },
                { status: 400 }
            );
        }

        const admin = await Admin.findOne({ username });
        if (!admin) {
            return NextResponse.json(
                { success: false, message: 'admin not found' },
                { status: 404 }
            );
        }

        const valid = await admin.verifyPassword(oldPassword);
        if (!valid) {
            return NextResponse.json(
                { success: false, message: 'invalid credentials' },
                { status: 401 }
            );
        }

        const salt = await bcrypt.genSalt(10);
        admin.password = await bcrypt.hash(newPassword, salt);
        await admin.save();

        return NextResponse.json(
            { success: true, message: 'password updated successfully' },
            { status: 200 }
        );

    } catch (err) {
        console.error('update password error:', err.message);
        return NextResponse.json(
            { success: false, message: 'internal server error' },
            { status: 500 }
        );
    }
}