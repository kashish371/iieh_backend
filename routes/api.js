const express = require('express');
const router = express.Router();
const Enquiry = require('../models/Enquiry');
const Contact = require('../models/Contact');

// @route   POST /api/enquiry
// @desc    Receive course enquiry
router.post('/enquiry', async (req, res) => {
  try {
    const newEnquiry = new Enquiry(req.body);
    await newEnquiry.save();
    res.status(200).json({ msg: "Enquiry stored successfully" });
  } catch (err) {
    res.status(500).send('Server Error during transmission');
  }
});

// @route   POST /api/contact
// @desc    Receive general contact message
router.post('/contact', async (req, res) => {
  try {
    const newContact = new Contact(req.body);
    await newContact.save();
    res.status(201).json({ msg: "Contact message logged" });
  } catch (err) {
    res.status(500).send('Encryption failure / Server error');
  }
});

module.exports = router;