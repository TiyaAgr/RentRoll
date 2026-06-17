const Tenant = require('../models/Tenant');
const Property = require('../models/Property');

const createTenant = async (req, res) => {
  try {
    const property = await Property.findOne({ 
      _id: req.body.propertyId, 
      landlordId: req.userId 
    });

    if (!property) {
      return res.status(404).json({ error: "Property not found or you do not own it." });
    }

    const newTenant = new Tenant({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      leaseStart: req.body.leaseStart,
      leaseEnd: req.body.leaseEnd,
      propertyId: req.body.propertyId,
      landlordId: req.userId
    });

    const savedTenant = await newTenant.save();
    res.status(201).json(savedTenant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getTenants = async (req, res) => {
  try {
    const tenants = await Tenant.find({ landlordId: req.userId }).populate('propertyId');
    res.json(tenants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteTenant = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.params.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found." });
    }
    const property = await Property.findById(tenant.propertyId);
    if (!property || property.landlordId.toString() !== req.userId) {
      return res.status(403).json({ error: "You do not own the property this tenant lives in." });
    }
    await Tenant.findByIdAndDelete(req.params.id);
    res.json({ message: "Tenant deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createTenant, getTenants, deleteTenant };