import express from 'express';
import Donor from '../models/Donor.js';

const router = express.Router();

// @desc    Register a new donor
// @route   POST /api/donors
router.post('/', async (req, res) => {
  try {
    const { name, bloodGroup, city, phone, email } = req.body;

    if (!name || !bloodGroup || !city || !phone) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    // Basic validation for blood group
    const validBloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
    if (!validBloodGroups.includes(bloodGroup)) {
      return res.status(400).json({ message: 'Invalid blood group provided' });
    }

    // Create donor
    const donor = new Donor({
      name,
      bloodGroup,
      city,
      phone,
      email,
    });

    const savedDonor = await donor.save();
    res.status(201).json(savedDonor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get donors (with optional filters for blood group and city)
// @route   GET /api/donors
router.get('/', async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;
    const filter = {};

    if (bloodGroup) {
      filter.bloodGroup = bloodGroup;
    }

    if (city) {
      // Case-insensitive exact match or partial match on city name
      filter.city = { $regex: new RegExp(city.trim(), 'i') };
    }

    // Only return available donors
    filter.isAvailable = true;

    const donors = await Donor.find(filter).sort({ createdAt: -1 });
    res.status(200).json(donors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
