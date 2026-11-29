import {
    uploadStory,
    getAllStories
} from '@/app/api/controllers/story.controller';
import dbConnect from '../../lib/db.connect';

export async function POST(req) {
    await dbConnect();
    return uploadStory(req);
}

export async function GET() {
    await dbConnect();
    return getAllStories();
}