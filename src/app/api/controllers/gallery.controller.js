import { NextResponse } from 'next/server';
import Gallery from '../models/gallery.model';
import {
    uploadBufferToCloudinary,
    deleteFromCloudinary
} from '../config/cloudinary.config';
import { photoValidation } from '../validators/gallery.validation';

/**
 * POST → Upload Photo
 * expects: multipart/form-data
 */
export async function uploadPhoto(req) {
    try {
    
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json(
                { message: 'no file provided' },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const result = await uploadBufferToCloudinary(buffer, {
            folder: 'gallery'
        });

        const newPhoto = await Gallery.create({
            url: result.secure_url,
            public_id: result.public_id,
            category: formData.get('category') || '',
            caption: formData.get('caption') || '',
            description: formData.get('description') || ''
        });

        return NextResponse.json(newPhoto, { status: 201 });

    } catch (err) {
        console.error('upload photo error:', err.message);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}


/**
 * GET → Get All Photos
 */
export async function getAllPhotos() {
    try {
       
        const photos = await Gallery.find().sort({ createdAt: -1 });

        return NextResponse.json(photos, { status: 200 });

    } catch (err) {
        console.error('get photos error:', err.message);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}


/**
 * PUT → Update Caption / Category / Description
 */
export async function updateCaption(req, { params }) {
    try {
       
        const { id } = await params;
        const body = await req.json();
        const { category, caption, description } = body;

        const parsed = photoValidation.safeParse({
            category,
            caption,
            description
        });

        if (!parsed.success) {
            return NextResponse.json(
                { message: parsed.error.errors[0].message },
                { status: 400 }
            );
        }

        const updated = await Gallery.findByIdAndUpdate(
            id,
            { category, caption, description },
            { new: true }
        );

        if (!updated) {
            return NextResponse.json(
                { message: 'photo not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(updated, { status: 200 });

    } catch (err) {
        console.error('update photo error:', err.message);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}


/**
 * DELETE → Delete Photo
 */
export async function deletePhoto(req, { params }) {
    try {

        const { id } = await params;

        const photo = await Gallery.findById(id);
        if (!photo) {
            return NextResponse.json(
                { message: 'photo not found' },
                { status: 404 }
            );
        }

        await deleteFromCloudinary(photo.public_id);
        await photo.deleteOne();

        return NextResponse.json(
            { message: 'photo deleted' },
            { status: 200 }
        );

    } catch (err) {
        console.error('delete photo error:', err.message);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}
