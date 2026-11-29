import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

/**
 * Cloudinary configuration
 * Loaded automatically from Next.js env system
 */
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.NEXT_PUBLIC_CLOUDINARY_API_SECRET,
  secure: true
});

/**
 * Upload buffer to Cloudinary
 * @param {Buffer} buffer
 * @param {Object} options
 */
export const uploadBufferToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'auto',
          folder: options.folder || 'gallery',
          ...options
        },
        (error, result) => {
          if (error) return reject(error);
          resolve(result);
        }
      );

      streamifier.createReadStream(buffer).pipe(uploadStream);

    } catch (err) {
      reject(err);
    }
  });
};

/**
 * Delete asset from Cloudinary
 * @param {string} publicId
 * @param {string} resourceType
 */
export const deleteFromCloudinary = async (
  publicId,
  resourceType = 'image'
) => {
  if (!publicId) {
    throw new Error('public id is required');
  }

  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType
  });
};

export { cloudinary };