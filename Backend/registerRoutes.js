// routes/registerRoutes.js
const express = require('express');
const Student = require('./studentModel'); // Adjust the path if needed
const router = express.Router();

// Handle student registration
router.post('/register-student', async (req, res) => {
 // console.log(req.body); // Log the incoming request body

  try {
    const { studentName, email, phoneNumber, address, state, compitativeExam, standard, school, percentage, password, confirmPassword } = req.body;

    // Check if the student already exists
    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.status(400).json({ error: 'Email already exists. Please use a different email.' });
    }

    // Create a new student
    const student = new Student({
      studentName,
      email,
      phoneNumber,
      address,
      state,
      compitativeExam,
      standard,
      school,
      percentage,
      password,
      confirmPassword,
    });

    // Save the student to the database
    await student.save();

    res.status(200).json({ message: 'Student registered successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while registering the student.' });
  }
});

module.exports = router;
