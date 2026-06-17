const express = require('express');
const router = express.Router();

const { createPayment, getPayments, getTenantPayments, deletePayment } = require('../controllers/paymentController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createPayment);
router.get('/', authMiddleware, getPayments);
router.get('/tenant/:tenantId', authMiddleware, getTenantPayments);
router.delete('/:id', authMiddleware, deletePayment);

module.exports = router;