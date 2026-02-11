const studentDetails = JSON.parse(localStorage.getItem('studentDetails'));

async function fetchColleges() {
    try {
        const response = await fetch('http://localhost:5000/api/colleges'); // API call to fetch college data
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const colleges = await response.json(); // Parse the JSON data
        

        if (studentDetails) {
            const compitativeExam = studentDetails.compitativeExam; // Access the competitiveExam

            // Filter colleges where the competitiveExam is in the examsAccepted array
            const filteredColleges = colleges.filter(college => {
                return college.examsAccepted.includes(compitativeExam);
            });

            populateTable(filteredColleges); // Call populateTable to render the filtered data
        } else {
            console.error('No student details found in localStorage.');
            alert('Student details not found.');
        }
    } catch (error) {
        console.error("Error fetching college data:", error);
        alert('Failed to fetch college data.');
    }
}

// Function to populate the table with college data
function populateTable(colleges) {
    const tableBody = document.getElementById("school-table-body");

    // Clear existing table rows
    tableBody.innerHTML = '';

    // Loop through each college and create a new row for each one
    colleges.forEach(college => {
        const row = document.createElement("tr");

        // Add the data to each column in the row
        row.innerHTML = `
            <td>${college.name}</td>
            <td>${college.ranking}</td>
            <td>${college.location}</td>
            <td>${college.cutoffRank}</td>
            <td>${college.establishedYear}</td>
            <td>${college.studentCapacity}</td>
            <td>${college.campusSize}</td>
            <td>₹${college.averagePlacementPackage.toLocaleString()}</td>
            <td>${college.examsAccepted.join(", ")}</td>
            <td>${college.coursesOffered.join(", ")}</td>
            <td>${college.details}</td>
            <td><a href="${college.url}" target="_blank">Visit Website</a></td>
        `;

        // Append the row to the table body
        tableBody.appendChild(row);
    });
}

// Call the fetchColleges function when the page loads
window.onload = function() {
    if (studentDetails) {
        const studentName = studentDetails.studentName;
        
        // Set the student's name as the text content of the span
        document.getElementById('username').textContent = studentName;
    }
    fetchColleges();
}

// Logout function
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('studentDetails');
    localStorage.removeItem('competitiveExam'); // Optional, if you want to clear competitive exam as well
    alert("You have been logged out.");
    window.location.href = 'index.html';
}

 // Script to change the search input placeholder based on selected radio button
 document.querySelectorAll('input[name="filterOptions"]').forEach(radio => {
    radio.addEventListener('change', function () {
        let searchInput = document.getElementById('search-query');
        searchInput.value = ""; 
        switch (this.value) {
            case 'name':
                searchInput.placeholder = "Search for colleges by name...";
                break;
            case 'location':
                searchInput.placeholder = "Search for colleges by location...";
                break;
            case 'exams':
                searchInput.placeholder = "Search for colleges by exams accepted...";
                break;
            case 'courses':
                searchInput.placeholder = "Search for colleges by courses offered...";
                break;
            case 'Default':
                searchInput.placeholder = "Search for colleges by Default...";
                break;
        }
    });
});

// Default search placeholder setup
document.getElementById('filterName').checked = true;
document.getElementById('search-query').placeholder = "Search for colleges by name...";


// Add event listener to the search button
document.getElementById('search-btn').addEventListener('click', function () {
    // Create a GET request to the backend API
    fetch(`http://localhost:5000/api/colleges`)
        .then(response => response.json())
        .then(data => {
            filterColleges(data)
        })
        .catch(error => {
            console.error('Error:', error);
            alert("There was an error while fetching the search results.");
        });
});


function filterColleges(colleges) {
    const selectedFilter = document.querySelector('input[name="filterOptions"]:checked')?.value;
    const searchValue = document.getElementById('search-query').value.trim().toLowerCase(); // Optional input field for additional filtering
    const searchQuery = document.getElementById('search-query').value.trim();
    if (!searchQuery && !selectedFilter) {
        alert("Please enter a search term.");
        return;
    }
    let filteredColleges = colleges;

    switch (selectedFilter) {
        case 'name':
            filteredColleges = colleges.filter(college => 
                college.name.toLowerCase().includes(searchValue)
            );
            break;
        case 'location':
            filteredColleges = colleges.filter(college => 
                college.location.toLowerCase().includes(searchValue)
            );
            break;
        case 'exams':
            filteredColleges = colleges.filter(college => 
                college.examsAccepted.some(exam => exam.toLowerCase().includes(searchValue))
            );
            break;
        case 'courses':
            filteredColleges = colleges.filter(college => 
                college.coursesOffered.some(course => course.toLowerCase().includes(searchValue))
            );
            break;
        case 'Default':
            const compitativeExam = studentDetails.compitativeExam; // Access the competitiveExam
            filteredColleges = colleges.filter(college => {
                return college.examsAccepted.includes(compitativeExam);
            });
            break;    
        default:
            break;
    }

    populateTable(filteredColleges); // Render the filtered data
}



// async function fetchFilteredColleges() {
//     const searchQuery = document.getElementById('search').value.trim();  // Get the search input
//     const filterOption = document.querySelector('input[name="filterOptions"]:checked').value;  // Get selected filter option

//     if (!searchQuery) {
//         alert('Please enter a search term.');
//         return;
//     }

//     try {
//         // API call to fetch filtered colleges
//         const response = await fetch('http://localhost:5000/api/searchColleges', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//                 filter: filterOption,
//                 query: searchQuery,
//             })
//         });

//         if (!response.ok) {
//             throw new Error('Network response was not ok');
//         }

//         const colleges = await response.json();  // Parse the JSON response
//         populateTable(colleges);  // Populate the table with the filtered colleges

//     } catch (error) {
//         console.error('Error fetching filtered colleges:', error);
//         alert('Failed to fetch filtered college data.');
//     }
// }

