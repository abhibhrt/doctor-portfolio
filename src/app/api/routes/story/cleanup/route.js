import { cleanupExpiredStories } from '@/app/api/controllers/story.controller';

export async function POST() {
    await cleanupExpiredStories();
    return new Response('cleanup done');
}