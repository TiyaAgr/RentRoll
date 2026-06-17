const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
  address: {
    type: String,
    required: true
  },
  monthlyRent: {
    type: Number,
    required: true
  },
  rentDueDay: {
    type: Number, 
    required: true,
    min: 1,
    max: 31
  },
  landlordId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User' 
  }
}, { timestamps: true });

const Property = mongoose.model('Property', PropertySchema);

module.exports = Property;