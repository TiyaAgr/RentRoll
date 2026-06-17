const Property = require('../models/Property');

const createProperty = async (req, res) => {
  try {
    const newProperty = new Property({
      address: req.body.address,
      monthlyRent: req.body.monthlyRent,
      rentDueDay: req.body.rentDueDay,
      landlordId: req.userId 
    });

    const savedProperty = await newProperty.save();
    res.status(201).json(savedProperty);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getProperties = async (req, res) => {
  try {
    const properties = await Property.find({ landlordId: req.userId });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ error: "Property not found." });
    }
    if (property.landlordId.toString() !== req.userId) {
      return res.status(403).json({ error: "You do not own this property." });
    }
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: "Property deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createProperty, getProperties, deleteProperty };