import {
    updateCaption,
    deletePhoto
} from '@/app/api/controllers/gallery.controller';
import dbConnect from '@/app/api/lib/db.connect';

export async function PUT(req, context) {
    await dbConnect();
    return updateCaption(req, context);
}

export async function DELETE(req, context) {
    await dbConnect();
    return deletePhoto(req, context);
}