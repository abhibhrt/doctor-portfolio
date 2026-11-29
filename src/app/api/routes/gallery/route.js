import {
    uploadPhoto,
    getAllPhotos
} from '@/app/api/controllers/gallery.controller';
import dbConnect from '../../lib/db.connect';

export async function POST(req) {
    await dbConnect();
    return uploadPhoto(req);
}

export async function GET() {
    await dbConnect();
    return getAllPhotos();
}
