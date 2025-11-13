const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/', async (req, res) => {
  try {
    const { items, totalAmount } = req.body;

    const newOrder = new Order({
      items,
      totalAmount,
    });

    const order = await newOrder.save();

    res.status(201).json({
      success: true,
      message: 'Order created successfully!',
      order: order,
    });

  } catch (err) {
    console.error('Error creating order:', err.message);
    res.status(500).json({
      success: false,
      message: 'Server error. Failed to create order.',
    });
  }
});

module.exports = router;