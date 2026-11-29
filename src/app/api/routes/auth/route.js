import {
    loginAdmin,
    updateAdminPassword
} from '@/app/api/controllers/admin.controller';
import { verifyAdminRequest } from '@/app/api/middlewares/auth.middleware';
import { withDatabase } from '@/app/api/lib/with-database';

export const POST = withDatabase((request) => loginAdmin(request));

export async function PUT(request) {
    const { admin, response } = verifyAdminRequest(request);
    if (response) return response;
    return withDatabase(() => updateAdminPassword(request, admin))();
}
