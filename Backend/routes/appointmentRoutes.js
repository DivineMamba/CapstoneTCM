
const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/authenticate');

// GET all appointments accessible to this user
router.get('/', authenticate, async (req, res) => {
  try {
    const { data, error } = await req.supabase
      .from('appointments')
      .select('*');

    if (error) {
      return res.status(400).json({
        message: error.message
      });
    }

    res.json(data);

  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve appointments'
    });
  }
});

module.exports = router;
