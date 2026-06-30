import mongoose from 'mongoose';

const donorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true,
  },
  bloodGroup: {
    type: String,
    required: [true, 'Please specify a blood group'],
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  city: {
    type: String,
    required: [true, 'Please add a city'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Please add a phone number'],
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Index to optimize searching by city and blood group
donorSchema.index({ city: 1, bloodGroup: 1 });

const Donor = mongoose.model('Donor', donorSchema);

export default Donor;
