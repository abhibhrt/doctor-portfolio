import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const adminSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            unique: true,
            required: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        role: {
            type: String,
            enum: ['admin'],
            default: 'admin'
        }
    },
    { timestamps: true }
);

/**
 * Hash password before save
 */
adminSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

/**
 * Verify password
 */
adminSchema.methods.verifyPassword = async function (password) {
    return bcrypt.compare(password, this.password);
};

/**
 * Prevent model overwrite in Next.js
 */
const Admin =
    mongoose.models.Admin || mongoose.model('Admin', adminSchema);

export default Admin;