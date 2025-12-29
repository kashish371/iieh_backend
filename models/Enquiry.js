const mongoose = require('mongoose');

const EnquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobileno: { type: Number, required: true },
  email: { type: String, required: true },
  course: { type: String, required: true },
  message: String,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Enquiry', EnquirySchema);