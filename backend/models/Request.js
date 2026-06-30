import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema({
  patientName: {
    type: String,
    required: [true, 'Please add a patient name'],
    trim: true,
  },
  bloodGroup: {
    type: String,
    required: [true, 'Please specify the required blood group'],
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
  },
  city: {
    type: String,
    required: [true, 'Please add a city/location'],
    trim: true,
  },
  hospital: {
    type: String,
    required: [true, 'Please add a hospital name/address'],
    trim: true,
  },
  contactPhone: {
    type: String,
    required: [true, 'Please add a contact phone number'],
    trim: true,
  },
  urgency: {
    type: String,
    required: [true, 'Please select urgency level'],
    enum: ['Immediate', 'Within 24 Hours', 'Within a week'],
  },
  status: {
    type: String,
    enum: ['Open', 'Fulfilled'],
    default: 'Open',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Request = mongoose.model('Request', requestSchema);

export default Request;
