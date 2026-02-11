document.getElementById("loginForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  // Get email and password values
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  // Create data object
  const data = { email, password };

  try {
      // Make a POST request to the backend API using async/await
      const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
              'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
      });

      // Check if the response status is OK (2xx)
      if (!response.ok) {
          const errorData = await response.json(); // Attempt to parse error response
          displayError(errorData.message || 'Login failed! Please check your credentials.');
          return; // Exit the function if login fails
      }

      // Parse the response JSON if status is OK
      const responseData = await response.json();

      if (responseData.token) {
          // Login successful, store token and student details in localStorage
          localStorage.setItem('token', responseData.token);
          localStorage.setItem('studentDetails', JSON.stringify(responseData.studentDetails));

          alert('Login Successful!');
          window.location.href = 'dashboard.html'; // Redirect to dashboard
      } else {
          displayError(responseData.message || 'Login failed! Please check your credentials.');
      }
  } catch (error) {
      console.error('Error:', error);
      displayError(`An error occurred while logging in: ${error.message}`);
  }
});

// Function to display error message in the span
function displayError(message) {
  const errorMessageSpan = document.getElementById("error-message");
  errorMessageSpan.textContent = message;
  errorMessageSpan.style.display = "block"; // Show the error message
}



