import {
    deleteStory
} from '@/app/api/controllers/story.controller';
import dbConnect from '@/app/api/lib/db.connect';

export async function DELETE(req, context) {
    await dbConnect();
    return deleteStory(req, context);
}