import { NextResponse } from 'next/server';
import Story from '../models/story.model';
import {
    uploadBufferToCloudinary,
    deleteFromCloudinary
} from '../config/cloudinary.config';

/**
 * POST → Upload Story (24h expiry)
 * expects: multipart/form-data
 */
export async function uploadStory(req) {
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
            folder: 'stories',
            resource_type: 'auto'
        });

        const expireAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

        const story = await Story.create({
            url: result.secure_url,
            public_id: result.public_id,
            resource_type: result.resource_type || 'image',
            expireAt,
            caption: formData.get('caption') || ''
        });

        return NextResponse.json(story, { status: 201 });

    } catch (err) {
        console.error('story upload error:', err);
        return NextResponse.json(
            { message: 'failed to upload story' },
            { status: 500 }
        );
    }
}


/**
 * GET → Get Active Stories
 */
export async function getAllStories() {
    try {

        const now = new Date();
        const stories = await Story
            .find({ expireAt: { $gt: now } })
            .sort({ createdAt: -1 });

        return NextResponse.json(stories, { status: 200 });

    } catch (err) {
        console.error('get stories error:', err);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}


/**
 * DELETE → Delete Story
 */
export async function deleteStory(req, { params }) {
    try {

        const { id } = await params;

        const story = await Story.findById(id);
        if (!story) {
            return NextResponse.json(
                { message: 'story not found' },
                { status: 404 }
            );
        }

        await deleteFromCloudinary(
            story.public_id,
            story.resource_type
        );

        await story.deleteOne();

        return NextResponse.json(
            { message: 'story deleted successfully' },
            { status: 200 }
        );

    } catch (err) {
        console.error('delete story error:', err);
        return NextResponse.json(
            { message: err.message },
            { status: 500 }
        );
    }
}


/**
 * Utility → Cleanup Expired Stories
 * (cron / scheduled job usage)
 */
export async function cleanupExpiredStories() {
    try {

        const now = new Date();
        const expiredStories = await Story.find({
            expireAt: { $lte: now }
        });

        for (const story of expiredStories) {
            await deleteFromCloudinary(
                story.public_id,
                story.resource_type
            );
            await story.deleteOne();
        }

        if (expiredStories.length > 0) {
            console.log(`cleaned ${expiredStories.length} expired stories`);
        }

    } catch (err) {
        console.error('story cleanup error:', err);
    }
}