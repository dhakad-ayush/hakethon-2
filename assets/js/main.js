// Wait for the entire HTML document to be loaded before running any script
document.addEventListener('DOMContentLoaded', function() {

    // --- Code for Login Page ---
    if (document.getElementById('login-form')) {
        const roleButtons = document.querySelectorAll('.role-btn');
        const userRoleInput = document.getElementById('userRole');
        const loginForm = document.getElementById('login-form');

        roleButtons.forEach(button => {
            button.addEventListener('click', () => {
                roleButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                userRoleInput.value = button.dataset.role;
            });
        });

        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const selectedRole = userRoleInput.value;
            if (selectedRole === 'patient') {
                alert('Login Successful! Redirecting to Patient Dashboard...');
                window.location.href = 'dashboard.html';
            } else if (selectedRole === 'doctor') {
                alert('Login Successful! Redirecting to Doctor Dashboard...');
                window.location.href = 'doctor-dashboard.html';
            }
        });
    }

    // --- Code for Sign Up Page ---
    if (document.getElementById('signup-form')) {
        const roleButtons = document.querySelectorAll('.role-btn');
        const userRoleInput = document.getElementById('userRole');
        const signupForm = document.getElementById('signup-form');

        roleButtons.forEach(button => {
            button.addEventListener('click', () => {
                roleButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                userRoleInput.value = button.dataset.role;
            });
        });

        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const selectedRole = userRoleInput.value;
            const userName = document.getElementById('signup-name').value;
            alert(`Thank you, ${userName}! Your ${selectedRole} account created. Please log in.`);
            window.location.href = 'login.html';
        });
    }

    // --- Code for Patient Dashboard Page ---
    if (document.querySelector('.quick-actions')) {
        const userData = { name: "Sameer Kumar" };
        const greetingElement = document.getElementById('greeting');
        const userNameElement = document.getElementById('user-name');
        
        if (greetingElement && userNameElement) {
            const currentHour = new Date().getHours();
            let greetingText = "Good Evening,";
            if (currentHour < 12) { greetingText = "Good Morning,"; } 
            else if (currentHour < 18) { greetingText = "Good Afternoon,"; }
            greetingElement.textContent = greetingText;
            userNameElement.textContent = userData.name;
        }
    }

    // --- Code for Records Page ---
    if (document.querySelector('.records-content')) {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const recordItems = document.querySelectorAll('.record-item');
        const searchInput = document.getElementById('searchInput');
        const modal = document.getElementById('recordModal');
        const viewButtons = document.querySelectorAll('.view-btn');
        const closeBtn = document.querySelector('.modal .close-btn');

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                const filter = button.dataset.filter;
                recordItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'flex';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });

        searchInput.addEventListener('keyup', () => {
            const searchTerm = searchInput.value.toLowerCase();
            recordItems.forEach(item => {
                const title = item.querySelector('h4').textContent.toLowerCase();
                item.style.display = title.includes(searchTerm) ? 'flex' : 'none';
            });
        });
        
        if (modal) {
            viewButtons.forEach(button => button.addEventListener('click', () => { modal.style.display = 'block'; }));
            closeBtn.onclick = () => { modal.style.display = 'none'; };
            window.onclick = (event) => { if (event.target == modal) { modal.style.display = 'none'; } };
        }
    }

    // --- Code for Profile Page ---
    if (document.querySelector('.profile-grid')) {
        const tabButtons = document.querySelectorAll('.profile-tabs .tab-btn');
        const tabContents = document.querySelectorAll('.profile-details-card .tab-content');
        const editBtn = document.getElementById('edit-profile-btn');
        const profileInputs = document.querySelectorAll('.profile-details-card input[readonly]');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                button.classList.add('active');
                document.getElementById(button.dataset.tab).classList.add('active');
            });
        });

        editBtn.addEventListener('click', () => {
            const isEditMode = editBtn.classList.toggle('save-mode');
            editBtn.innerHTML = isEditMode ? '<i class="fas fa-save"></i> Save Changes' : '<i class="fas fa-pencil-alt"></i> Edit Profile';
            profileInputs.forEach(input => {
                isEditMode ? input.removeAttribute('readonly') : input.setAttribute('readonly', true);
            });
        });
    }

    // --- Code for Find Hospital Page ---
   // Check if we are on the find-hospital page
if (document.querySelector('.find-hospital-content')) {

    // Sample hospital data (in a real app, this would come from a database)
    const hospitals = [
        {
            name: 'General Hospital, Ernakulam',
            address: 'Park Avenue, Marine Drive, Kochi',
            city: 'ernakulam',
            type: 'govt',
            services: ['emergency', 'cardiology'],
            distance: '5 km'
        },
        {
            name: 'Lakeshore Hospital',
            address: 'NH 66, Nettoor, Maradu, Kochi',
            city: 'ernakulam',
            type: 'private',
            services: ['emergency', 'neurology'],
            distance: '12 km'
        },
        {
            name: 'Aster Medcity',
            address: 'Kuttisahib Road, South Chittoor, Kochi',
            city: 'ernakulam',
            type: 'private',
            services: ['emergency', 'oncology'],
            distance: '15 km'
        },
        {
            name: 'Medical College Hospital, Kozhikode',
            address: 'Medical College Rd, Kozhikode',
            city: 'kozhikode',
            type: 'govt',
            services: ['emergency', 'general'],
            distance: '180 km'
        },
        {
            name: 'District Model Hospital, Thrissur',
            address: 'Swaraj Round E, Chembukkav, Thrissur',
            city: 'thrissur',
            type: 'govt',
            services: ['emergency', 'pediatrics'],
            distance: '75 km'
        }
    ];

    const hospitalListContainer = document.getElementById('hospital-list');
    const searchInput = document.getElementById('hospitalSearchInput');
    const filterButtons = document.querySelectorAll('.filter-buttons .filter-btn');
    const resultsCount = document.getElementById('results-count');

    // Function to render the list of hospitals
    function renderHospitals(hospitalData) {
        hospitalListContainer.innerHTML = ''; // Clear existing list
        
        if (hospitalData.length === 0) {
            hospitalListContainer.innerHTML = '<p style="padding: 15px;">No hospitals found.</p>';
        }

        hospitalData.forEach(hospital => {
            const card = document.createElement('div');
            card.className = 'hospital-card';
            
            let tagsHTML = '';
            if (hospital.services.includes('emergency')) {
                tagsHTML += '<span><i class="fas fa-star"></i> 24/7 Emergency</span>';
            }
            if (hospital.services.includes('cardiology')) {
                tagsHTML += '<span><i class="fas fa-heartbeat"></i> Cardiology</span>';
            }

            card.innerHTML = `
                <h4>${hospital.name}</h4>
                <p>${hospital.address}</p>
                <div class="hospital-tags">${tagsHTML}</div>
                <p class="distance">Approx. ${hospital.distance} away</p>
            `;
            hospitalListContainer.appendChild(card);
        });

        resultsCount.textContent = `Showing ${hospitalData.length} Hospital(s)`;
    }

    // Function to filter and render hospitals
    function filterAndRender() {
        const searchTerm = searchInput.value.toLowerCase();
        const activeFilter = document.querySelector('.filter-buttons .filter-btn.active').dataset.filter;

        let filteredHospitals = hospitals.filter(hospital => {
            const matchesSearch = hospital.name.toLowerCase().includes(searchTerm) || hospital.city.toLowerCase().includes(searchTerm);
            
            let matchesFilter = false;
            if (activeFilter === 'all') {
                matchesFilter = true;
            } else if (activeFilter === 'emergency') {
                matchesFilter = hospital.services.includes('emergency');
            } else {
                matchesFilter = hospital.type === activeFilter;
            }

            return matchesSearch && matchesFilter;
        });

        renderHospitals(filteredHospitals);
    }

    // Add event listeners
    searchInput.addEventListener('keyup', filterAndRender);
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterAndRender();
        });
    });

    // Initial render on page load
    renderHospitals(hospitals);
}


    
    // --- Code for Support Page ---
    // Check if we are on the support page
if (document.querySelector('.support-grid')) {
    
    // --- FAQ Accordion Functionality ---
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            const answer = question.nextElementSibling;
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // --- Chat Bot Functionality ---
    const chatWindow = document.getElementById('chat-window');
    const optionButtons = document.querySelectorAll('.chat-option-btn');

    const botAnswers = {
        "How do I upload a record?": "You can upload a new document by going to the 'My Records' page and clicking the '+ Upload Record' button.",
        "How to edit my profile?": "Simply go to the 'Profile' page from the sidebar menu. Click 'Edit Profile', make your changes, and then click 'Save Changes'.",
        "Is my data secure?": "Yes, your data is very secure. We use end-to-end encryption to protect all your personal and medical information."
    };

    // Function to add a message to the chat window
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message ${sender}-message`;

        let messageBubbleHTML = '';
        if (sender === 'bot') {
            messageBubbleHTML = `
                <img src="https://i.ibb.co/cNWJ01N/bot-avatar.png" alt="Bot" class="bot-avatar">
                <div class="message-bubble">${text}</div>
            `;
        } else {
            messageBubbleHTML = `<div class="message-bubble">${text}</div>`;
        }
        
        messageDiv.innerHTML = messageBubbleHTML;
        chatWindow.appendChild(messageDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight; // Auto-scroll to the bottom
    }

    // Event listener for option buttons
    optionButtons.forEach(button => {
        button.addEventListener('click', () => {
            const userQuestion = button.textContent;
            addMessage(userQuestion, 'user');

            // Disable buttons while bot "thinks"
            optionButtons.forEach(btn => btn.disabled = true);
            
            // Simulate bot thinking and then reply
            setTimeout(() => {
                const botReply = botAnswers[userQuestion] || "I'm sorry, I don't have an answer for that.";
                addMessage(botReply, 'bot');
                // Re-enable buttons
                optionButtons.forEach(btn => btn.disabled = false);
            }, 1000); // 1-second delay
        });
    });
}

    // --- Code for Schemes Page ---
    // Check if we are on the schemes page
if (document.querySelector('.schemes-grid')) {
    const eligibilityButtons = document.querySelectorAll('.check-eligibility-btn');

    eligibilityButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert('This feature is coming soon! For now, please click "Learn More" to visit the official website.');
        });
    });
}


    // --- Code for Doctor Dashboard ---

// Check if we are on the doctor dashboard page
if (document.querySelector('.doctor-dashboard-grid')) {
    
    const searchForm = document.getElementById('patient-search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const searchTerm = document.getElementById('patientSearchInput').value;
            if(searchTerm) {
                alert(`Searching for patient: ${searchTerm}...`);
            } else {
                alert('Please enter a patient name or ID to search.');
            }
        });
    }
    // NOTE: The event listener for '.view-patient-btn' has been removed
    // because the appointment items are now direct links.
}

    // --- Code for Patient Record View Page (by Doctor) ---
    // Check if we are on the patient record view page
if (document.querySelector('.patient-banner')) {
    
    // --- Tab Switching Functionality ---
    const tabButtons = document.querySelectorAll('.record-tabs .tab-btn');
    const tabContents = document.querySelectorAll('.patient-records-main .tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Deactivate all
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Activate clicked
            button.classList.add('active');
            document.getElementById(button.dataset.tab).classList.add('active');
        });
    });

    // --- Add New Note Functionality ---
    const addNoteBtn = document.getElementById('add-note-btn');
    const newNoteTextarea = document.getElementById('new-note-textarea');
    const pastNotesList = document.getElementById('past-notes-list');

    if (addNoteBtn) {
        addNoteBtn.addEventListener('click', () => {
            const noteText = newNoteTextarea.value.trim();
            if (noteText === '') {
                alert('Please enter a note before saving.');
                return;
            }

            // Create a new note element
            const noteItem = document.createElement('div');
            noteItem.className = 'note-item';

            const currentDate = new Date().toLocaleDateString('en-GB', {
                day: 'numeric', month: 'short', year: 'numeric'
            }).replace(/ /g, ' '); // Format as "18 Sep 2025"

            noteItem.innerHTML = `
                <p>${noteText}</p>
                <div class="note-meta">
                    <span>Dr. Anjali Nair</span>
                    <span>${currentDate}</span>
                </div>
            `;

            // Add the new note to the top of the list
            pastNotesList.insertBefore(noteItem, pastNotesList.children[1]);

            // Clear the textarea
            newNoteTextarea.value = '';

            alert('Note saved successfully!');
        });
    }
}

});