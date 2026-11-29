import {
    updateCaption,
    deletePhoto
} from '@/app/api/controllers/gallery.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export async function PUT(request, context) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => updateCaption(request, context))();
}

export async function DELETE(request, context) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => deletePhoto(context))();
}
