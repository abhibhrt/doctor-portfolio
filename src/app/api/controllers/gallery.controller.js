import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Gallery from '../models/gallery.model';
import {
    uploadBufferToCloudinary,
    deleteFromCloudinary
} from '../config/cloudinary.config';
import { photoValidation } from '../validators/gallery.validation';

const maxPhotoSize = 5 * 1024 * 1024;
const allowedPhotoTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

export async function uploadPhoto(req) {
    let uploadedPublicId;
    try {
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') {
            return NextResponse.json(
                { success: false, message: 'A photo file is required' },
                { status: 400 }
            );
        }

        if (!allowedPhotoTypes.includes(file.type) || file.size === 0 || file.size > maxPhotoSize) {
            return NextResponse.json(
                { success: false, message: 'Upload a JPEG, PNG, WebP, or AVIF image up to 5 MB' },
                { status: 400 }
            );
        }

        const metadata = photoValidation.safeParse({
            category: formData.get('category') || '',
            caption: formData.get('caption') || '',
            description: formData.get('description') || ''
        });
        if (!metadata.success) {
            return NextResponse.json(
                { success: false, message: metadata.error.issues[0]?.message || 'Invalid photo details' },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const result = await uploadBufferToCloudinary(buffer, {
            folder: 'gallery',
            resource_type: 'image'
        });
        uploadedPublicId = result.public_id;

        const newPhoto = await Gallery.create({
            url: result.secure_url,
            public_id: result.public_id,
            ...metadata.data
        });

        return NextResponse.json({ success: true, data: newPhoto }, { status: 201 });
    } catch (error) {
        console.error('upload photo error:', error);
        if (uploadedPublicId) {
            try {
                await deleteFromCloudinary(uploadedPublicId);
            } catch (cleanupError) {
                console.error('failed to clean up uploaded photo:', cleanupError);
            }
        }
        return NextResponse.json(
            { success: false, message: 'Unable to upload photo' },
            { status: 500 }
        );
    }
}

export async function getAllPhotos() {
    try {
        const photos = await Gallery.find().sort({ createdAt: -1 });
        return NextResponse.json(photos, { status: 200 });
    } catch (error) {
        console.error('get photos error:', error);
        return NextResponse.json(
            { success: false, message: 'Unable to retrieve photos' },
            { status: 500 }
        );
    }
}

export async function updateCaption(req, { params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: 'Invalid photo id' },
                { status: 400 }
            );
        }

        const body = await req.json();
        const parsed = photoValidation.safeParse({
            category: body.category,
            caption: body.caption,
            description: body.description
        });
        if (!parsed.success) {
            return NextResponse.json(
                { success: false, message: parsed.error.issues[0]?.message || 'Invalid photo details' },
                { status: 400 }
            );
        }

        const updated = await Gallery.findByIdAndUpdate(
            id,
            parsed.data,
            { new: true, runValidators: true }
        );
        if (!updated) {
            return NextResponse.json(
                { success: false, message: 'Photo not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(updated, { status: 200 });
    } catch (error) {
        console.error('update photo error:', error);
        return NextResponse.json(
            { success: false, message: 'Unable to update photo' },
            { status: 500 }
        );
    }
}

export async function deletePhoto({ params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: 'Invalid photo id' },
                { status: 400 }
            );
        }

        const photo = await Gallery.findById(id);
        if (!photo) {
            return NextResponse.json(
                { success: false, message: 'Photo not found' },
                { status: 404 }
            );
        }

        await deleteFromCloudinary(photo.public_id);
        await photo.deleteOne();

        return NextResponse.json(
            { success: true, message: 'Photo deleted' },
            { status: 200 }
        );
    } catch (error) {
        console.error('delete photo error:', error);
        return NextResponse.json(
            { success: false, message: 'Unable to delete photo' },
            { status: 500 }
        );
    }
}
