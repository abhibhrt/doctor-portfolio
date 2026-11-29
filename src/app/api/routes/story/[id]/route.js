import { deleteStory } from '@/app/api/controllers/story.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export async function DELETE(request, context) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => deleteStory(context))();
}
