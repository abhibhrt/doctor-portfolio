import { loginAdmin } from '@/app/api/controllers/admin.controller';
import dbConnect from '../../lib/db.connect';

export async function POST(req) {
    await dbConnect();
    return loginAdmin(req);
}
