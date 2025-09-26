import mongoose, { Schema, Document } from 'mongoose';

export interface IAppointment extends Document {
  client: mongoose.Types.ObjectId;
  business: mongoose.Types.ObjectId;
  service: {
    name: string;
    price: number;
    duration: number;
  };
  date: Date;
  startTime: string; // formato HH:MM
  endTime: string; // formato HH:MM
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AppointmentSchema: Schema = new Schema({
  client: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  business: {
    type: Schema.Types.ObjectId,
    ref: 'Business',
    required: true
  },
  service: {
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    duration: {
      type: Number,
      required: true
    }
  },
  date: {
    type: Date,
    required: true
  },
  startTime: {
    type: String,
    required: true
  },
  endTime: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'pending'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.model<IAppointment>('Appointment', AppointmentSchema);