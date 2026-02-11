// // const mongoose = require('mongoose');

// // const studentDetailSchema = new mongoose.Schema(
// //     {
// //       studentName: { type: String, required: true },
// //       email: { type: String, required: true, unique: true },
// //       phoneNumber: { type: String, required: true },
// //       address: { type: String, required: true },
// //       state: { type: String, required: true },
// //       compitativeExam: { type: String, required: true },
// //       standard: { type: String, required: true },
// //       school: { type: String, required: true },
// //       percentage: { type: Number, required: true },
// //       password: {
// //         type: String,
// //         required: true,
// //         minlength: 8,
// //         maxlength: 12,
// //         validate: {
// //           validator: function (value) {
// //             // Regular expression for password validation
// //             const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;
// //             return regex.test(value); // Check if password matches the regex
// //           },
// //           message: 'Password must be between 8-12 characters, and contain at least one uppercase letter, one lowercase letter, one number, and one special character.'
// //         }
// //       },
// //       confirmPassword: {
// //         type: String,
// //         required: true,
// //         validate: {
// //           validator: function (value) {
// //             return value === this.password; // Check if confirmPassword matches password
// //           },
// //           message: 'Passwords do not match'
// //         }
// //       }
// //     },
// //     { timestamps: true }
// //   );
  
// //   const Student = mongoose.model('StudentDetails', studentDetailSchema, 'StudentDetails');
  
// //   module.exports = Student;



const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Define the student schema
const studentDetailSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phoneNumber: { type: String, required: true },
  address: { type: String, required: true },
  state: { type: String, required: true },
  compitativeExam: { type: String, required: true },
  standard: { type: String, required: true },
  school: { type: String, required: true },
  percentage: { type: Number, required: true },
  password: {
    type: String,
    required: true,
    minlength: 8,
    maxlength: 12,
    validate: {
      validator: function (value) {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;
        return regex.test(value);
      },
      message: 'Password must be between 8-12 characters, and contain at least one uppercase letter, one lowercase letter, one number, and one special character.'
    }
  },
  confirmPassword: {
    type: String,
    required: true,
    validate: {
      validator: function (value) {
        return value === this.password;
      },
      message: 'Passwords do not match'
    }
  }
}, { timestamps: true });

// Hash password before saving (if password is updated)
studentDetailSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  this.confirmPassword = await bcrypt.hash(this.confirmPassword, salt);
  next();
});

// Create the student model
const Student = mongoose.model('Student', studentDetailSchema,'StudentDetails');

module.exports = Student;


