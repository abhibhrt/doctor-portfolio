import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    date: {
      type: Date,
      required: true,
      validate: {
        validator: value => {
          const today = new Date();
          today.setUTCHours(0, 0, 0, 0);
          return value >= today;
        },
        message: 'appointment date must be today or in the future'
      }
    },
    type: {
      type: String,
      required: true,
      enum: ['consultation', 'preventive-health', 'routine-checkup', 'follow-up']
    },
    message: {
      type: String,
      trim: true
    }
  },
  { timestamps: true }
);

const Appointment =
  mongoose.models.appointment || mongoose.model('appointment', appointmentSchema);

export default Appointment;