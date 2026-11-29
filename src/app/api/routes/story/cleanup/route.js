import { cleanupExpiredStories } from '@/app/api/controllers/story.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';
import { NextResponse } from 'next/server';

export async function POST(request) {
    const response = requireAdmin(request);
    if (response) return response;

    return withDatabase(async () => {
        await cleanupExpiredStories();
        return NextResponse.json({ success: true, message: 'Expired stories cleaned up' });
    })();
}
