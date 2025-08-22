const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['machine', 'tool', 'land'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  priceType: {
    type: String,
    enum: ['per_day', 'per_hour'],
    required: true,
  },
  images: [{
    type: String,
  }],
  location: {
    district: String,
    village: String,
  },
  availability: {
    startDate: Date,
    endDate: Date,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  isSuspicious: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Listing', listingSchema);
