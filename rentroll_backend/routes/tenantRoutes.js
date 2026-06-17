const express = require('express');
const router = express.Router();

const { createTenant, getTenants, deleteTenant } = require('../controllers/tenantController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createTenant);
router.get('/', authMiddleware, getTenants);
router.delete('/:id', authMiddleware, deleteTenant);

module.exports = router;