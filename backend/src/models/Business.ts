import mongoose, { Schema, Document } from 'mongoose';

export interface IService {
  name: string;
  description?: string;
  price: number;
  duration: number; // en minutos
}

export interface IWorkingHours {
  day: number; // 0 = Domingo, 1 = Lunes, ..., 6 = Sábado
  isOpen: boolean;
  openTime: string; // formato HH:MM
  closeTime: string; // formato HH:MM
}

export interface IBusiness extends Document {
  owner: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  address: string;
  phone: string;
  email?: string;
  services: IService[];
  workingHours: IWorkingHours[];
  images: string[];
  rating: number;
  reviewCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  duration: {
    type: Number,
    required: true,
    min: 15 // mínimo 15 minutos
  }
});

const WorkingHoursSchema: Schema = new Schema({
  day: {
    type: Number,
    required: true,
    min: 0,
    max: 6
  },
  isOpen: {
    type: Boolean,
    default: true
  },
  openTime: {
    type: String,
    required: true
  },
  closeTime: {
    type: String,
    required: true
  }
});

const BusinessSchema: Schema = new Schema({
  owner: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  address: {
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
    trim: true,
    lowercase: true
  },
  services: [ServiceSchema],
  workingHours: [WorkingHoursSchema],
  images: [String],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model<IBusiness>('Business', BusinessSchema);