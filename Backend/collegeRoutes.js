const express = require('express');
const College = require('./collegeModel');  // Import the College model
const router = express.Router();

// Get all colleges data (GET)
router.get('/colleges', async (req, res) => {
    try {
        // Fetch all college data from the database
        const colleges = await College.find();
        res.status(200).json(colleges);  // Send the data as JSON response
    } catch (error) {
        console.error("Error fetching colleges data:", error);
        res.status(500).json({ error: 'An error occurred while fetching the college data.' });
    }
});





module.exports = router;
