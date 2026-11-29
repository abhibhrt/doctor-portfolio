import mongoose from 'mongoose';

const gallerySchema = new mongoose.Schema(
    {
        url: {
            type: String,
            trim: true
        },
        public_id: {
            type: String,
            trim: true
        },
        caption: {
            type: String,
            trim: true,
            maxlength: 200
        },
        category: {
            type: String,
            trim: true,
            maxlength: 30
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500
        }
    },
    { timestamps: true }
);

const Gallery = mongoose.models.gallery || mongoose.model('gallery', gallerySchema);

export default Gallery;