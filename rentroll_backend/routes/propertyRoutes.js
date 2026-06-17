const express = require('express');
const router = express.Router();

const { createProperty, getProperties, deleteProperty } = require('../controllers/propertyController');

const authMiddleware = require('../middleware/authMiddleware');

router.post('/', authMiddleware, createProperty);
router.get('/', authMiddleware, getProperties);
router.delete('/:id', authMiddleware, deleteProperty);

module.exports = router;