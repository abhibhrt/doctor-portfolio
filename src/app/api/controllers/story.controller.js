import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import Story from '../models/story.model';
import {
    uploadBufferToCloudinary,
    deleteFromCloudinary
} from '../config/cloudinary.config';

const maxStorySize = 20 * 1024 * 1024;
const allowedStoryTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'video/mp4',
    'video/webm'
];

export async function uploadStory(req) {
    let uploadedPublicId;
    let uploadedResourceType = 'image';
    try {
        const formData = await req.formData();
        const file = formData.get('file');
        const caption = formData.get('caption') || '';

        if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') {
            return NextResponse.json(
                { success: false, message: 'A story image or video file is required' },
                { status: 400 }
            );
        }

        if (!allowedStoryTypes.includes(file.type) || file.size === 0 || file.size > maxStorySize) {
            return NextResponse.json(
                { success: false, message: 'Upload a JPEG, PNG, WebP, AVIF, MP4, or WebM file up to 20 MB' },
                { status: 400 }
            );
        }
        if (typeof caption !== 'string' || caption.length > 200) {
            return NextResponse.json(
                { success: false, message: 'Caption must be 200 characters or fewer' },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());
        const result = await uploadBufferToCloudinary(buffer, {
            folder: 'stories',
            resource_type: 'auto'
        });
        uploadedPublicId = result.public_id;
        uploadedResourceType = result.resource_type || 'image';

        const story = await Story.create({
            url: result.secure_url,
            public_id: result.public_id,
            resource_type: uploadedResourceType,
            expireAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
            caption: caption.trim()
        });

        return NextResponse.json(story, { status: 201 });
    } catch (error) {
        console.error('story upload error:', error);
        if (uploadedPublicId) {
            try {
                await deleteFromCloudinary(uploadedPublicId, uploadedResourceType);
            } catch (cleanupError) {
                console.error('failed to clean up uploaded story:', cleanupError);
            }
        }
        return NextResponse.json(
            { success: false, message: 'Unable to upload story' },
            { status: 500 }
        );
    }
}

export async function getAllStories() {
    try {
        const stories = await Story
            .find({ expireAt: { $gt: new Date() } })
            .sort({ createdAt: -1 });
        return NextResponse.json(stories, { status: 200 });
    } catch (error) {
        console.error('get stories error:', error);
        return NextResponse.json(
            { success: false, message: 'Unable to retrieve stories' },
            { status: 500 }
        );
    }
}

export async function deleteStory({ params }) {
    try {
        const { id } = await params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return NextResponse.json(
                { success: false, message: 'Invalid story id' },
                { status: 400 }
            );
        }

        const story = await Story.findById(id);
        if (!story) {
            return NextResponse.json(
                { success: false, message: 'Story not found' },
                { status: 404 }
            );
        }

        await deleteFromCloudinary(story.public_id, story.resource_type);
        await story.deleteOne();

        return NextResponse.json(
            { success: true, message: 'Story deleted successfully' },
            { status: 200 }
        );
    } catch (error) {
        console.error('delete story error:', error);
        return NextResponse.json(
            { success: false, message: 'Unable to delete story' },
            { status: 500 }
        );
    }
}

export async function cleanupExpiredStories() {
    const now = new Date();
    const expiredStories = await Story.find({ expireAt: { $lte: now } });

    for (const story of expiredStories) {
        await deleteFromCloudinary(story.public_id, story.resource_type);
        await story.deleteOne();
    }

    if (expiredStories.length > 0) {
        console.log(`cleaned ${expiredStories.length} expired stories`);
    }
}
