import 'server-only';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';

let configured = false;

function configureCloudinary() {
  if (configured) return;

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new Error('Cloudinary server credentials are not configured');
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
    secure: true
  });
  configured = true;
}

/**
 * Upload buffer to Cloudinary
 * @param {Buffer} buffer
 * @param {Object} options
 */
export const uploadBufferToCloudinary = (buffer, options = {}) => {
  return new Promise((resolve, reject) => {
    try {
      configureCloudinary();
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

      uploadStream.on('error', reject);
      streamifier.createReadStream(buffer).on('error', reject).pipe(uploadStream);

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

  configureCloudinary();
  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType
  });
};

export { cloudinary };