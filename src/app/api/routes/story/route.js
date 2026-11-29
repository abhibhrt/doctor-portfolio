import {
    uploadStory,
    getAllStories
} from '@/app/api/controllers/story.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export async function POST(request) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => uploadStory(request))();
}

export const GET = withDatabase(() => getAllStories());
