import {
    uploadPhoto,
    getAllPhotos
} from '@/app/api/controllers/gallery.controller';
import requireAdmin from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export async function POST(request) {
    const response = requireAdmin(request);
    if (response) return response;
    return withDatabase(() => uploadPhoto(request))();
}

export const GET = withDatabase(() => getAllPhotos());
