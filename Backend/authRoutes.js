const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('./studentModel');  // Importing the student model

const router = express.Router();

// Login Route
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const student = await Student.findOne({ email });
    if (!student) {
      // Respond with 401 Unauthorized for invalid credentials
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare the password with the hashed password
    const isMatch = await bcrypt.compare(password, student.password);
    if (!isMatch) {
      // Respond with 401 Unauthorized for invalid credentials
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign({ id: student._id, email: student.email }, 'tejas', { expiresIn: '1h' });

    // Return student details along with the JWT token
    res.json({
      message: 'Login successful',
      token,
      studentDetails: {
        studentName: student.studentName,
        email: student.email,
        phoneNumber: student.phoneNumber,
        address: student.address,
        state: student.state,
        compitativeExam: student.compitativeExam,
        standard: student.standard,
        school: student.school,
        percentage: student.percentage
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;  // Export the router
