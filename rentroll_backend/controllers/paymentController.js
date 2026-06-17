const Payment = require('../models/Payment');
const Tenant = require('../models/Tenant');
const Property = require('../models/Property');

const createPayment = async (req, res) => {
  try {
    const tenant = await Tenant.findById(req.body.tenantId);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found." });
    }

    const property = await Property.findById(tenant.propertyId);
    if (!property) {
      return res.status(404).json({ error: "Property not found." });
    }

    if (property.landlordId.toString() !== req.userId) {
      return res.status(403).json({ error: "You do not own the property this tenant lives in." });
    }

    const newPayment = new Payment({
      tenantId: req.body.tenantId,
      amount: req.body.amount,
      paymentDate: req.body.paymentDate,
      method: req.body.method,
      type: req.body.type,
      notes: req.body.notes
    });

    const savedPayment = await newPayment.save();
    res.status(201).json(savedPayment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find().populate('tenantId');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getTenantPayments = async (req, res) => {
  try {
    const { tenantId } = req.params;

    const payments = await Payment.find({ tenantId: tenantId })
      .populate('tenantId')
      .sort({ paymentDate: -1 }); 

    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deletePayment = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ error: "Payment not found" });

    const tenant = await Tenant.findById(payment.tenantId);

    if (tenant) {
      const property = await Property.findById(tenant.propertyId);

      if (!property || property.landlordId.toString() !== req.userId) {
        return res.status(403).json({ error: "Unauthorized to delete this payment" });
      }
    }

    await Payment.findByIdAndDelete(req.params.id);
    res.json({ message: "Payment deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createPayment, getPayments, getTenantPayments, deletePayment };