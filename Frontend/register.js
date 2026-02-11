document.getElementById('registration-form').addEventListener('submit', async function (e) {
    e.preventDefault(); // Prevent the form from submitting normally
  
    // Collect form data
    const formData = {
      studentName: document.getElementById('studentName').value,
      email: document.getElementById('email').value,
      phoneNumber: document.getElementById('phoneNumber').value,
      address: document.getElementById('address').value,
      state: document.getElementById('state').value,
      compitativeExam: document.getElementById('compitativeExam').value,
      standard: document.getElementById('standard').value,
      school: document.getElementById('school').value,
      percentage: parseFloat(document.getElementById('percentage').value),
      password: document.getElementById('password').value,
      confirmPassword: document.getElementById('confirmPassword').value,
    };
  
    // Validation checks
    let isValid = true;
    let errorMessage = '';
  
    // Email validation (simple regex check)
    if (!isValidEmail(formData.email)) {
      isValid = false;
      errorMessage += 'Please enter a valid email address.<br>';
    }
  
    // Percentage validation (between 0 and 100)
    if (isNaN(formData.percentage) || formData.percentage < 0 || formData.percentage > 100) {
      isValid = false;
      errorMessage += 'Percentage should be between 0 and 100.<br>';
    }
  
    // Phone number validation (10 digits)
    if (!/^\d{10}$/.test(formData.phoneNumber)) {
      isValid = false;
      errorMessage += 'Phone number must be 10 digits long.<br>';
    }
  
    // Password validation (8-12 characters, at least one uppercase, one lowercase, one number, and one special character)
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,12}$/;
    if (!passwordPattern.test(formData.password)) {
      isValid = false;
      errorMessage += 'Password must be between 8-12 characters and contain at least one uppercase letter, one lowercase letter, one number, and one special character.<br>';
    }
  
    // Confirm password validation (check if passwords match)
    if (formData.password !== formData.confirmPassword) {
      isValid = false;
      errorMessage += 'Password and confirm password do not match.<br>';
    }
  
    if (!isValid) {
      // If validation fails, display errors and stop form submission
      document.getElementById('response-message').innerHTML = `<p style="color: red;">${errorMessage}</p>`;
      return;
    }
  
    // If all validations pass, send the form data to the backend
    try {
      const response = await fetch('http://localhost:5000/api/register-student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
  
      const result = await response.json();
  
      if (response.ok) {
        // Show success message
        document.getElementById('response-message').innerHTML = `<p style="color: green;">${result.message}</p>`;
        window.location.href = "index.html"; 
      } else {
        // Show error message from backend (e.g., duplicate email)
        document.getElementById('response-message').innerHTML = `<p style="color: red;">${result.error || 'An error occurred during registration.'}</p>`;
      }
  
    } catch (error) {
      // Handle network errors or unexpected issues
      document.getElementById('response-message').innerHTML = `<p style="color: red;">Error: ${error.message}</p>`;
    }
  });
  
  // Email validation function
  function isValidEmail(email) {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailPattern.test(email);
  }

  function goToHomePage() {
    window.location.href = "login.html"; // Change "index.html" to the home page URL
  }
  