const mongoose = require('mongoose');

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  subject: { type: String },
  message: { type: String, required: true },
  productCode: { type: String, default: '' },
  productName: { type: String, default: '' },
  
  status: { type: String, default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', inquirySchema);