import express from 'express';
import Request from '../models/Request.js';

const router = express.Router();

// @desc    Create a new blood request
// @route   POST /api/requests
router.post('/', async (req, res) => {
  try {
    const { patientName, bloodGroup, city, hospital, contactPhone, urgency } = req.body;

    if (!patientName || !bloodGroup || !city || !hospital || !contactPhone || !urgency) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!validBloodGroups.includes(bloodGroup)) {
      return res.status(400).json({ message: 'Invalid blood group' });
    }

    const validUrgencies = ['Immediate', 'Within 24 Hours', 'Within a week'];
    if (!validUrgencies.includes(urgency)) {
      return res.status(400).json({ message: 'Invalid urgency option' });
    }

    const newRequest = new Request({
      patientName,
      bloodGroup,
      city,
      hospital,
      contactPhone,
      urgency,
    });

    const savedRequest = await newRequest.save();
    res.status(201).json(savedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all open blood requests
// @route   GET /api/requests
router.get('/', async (req, res) => {
  try {
    // Return all requests that are Open, sorted by date (newest first)
    const requests = await Request.find({ status: 'Open' }).sort({ createdAt: -1 });
    res.status(200).json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Fulfill / close a blood request
// @route   PUT /api/requests/:id/fulfill
router.put('/:id/fulfill', async (req, res) => {
  try {
    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    request.status = 'Fulfilled';
    const updatedRequest = await request.save();

    res.status(200).json(updatedRequest);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
