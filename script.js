/**
 * script.js
 * Mzansi Youth Web Application
 * Enhanced JavaScript with full functionality
 * Implements dynamic UI behaviors, user interaction, data rendering, and responsive features
 */

document.addEventListener('DOMContentLoaded', () => {
    // ==== GLOBAL SELECTORS ====
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const notification = document.getElementById('notification');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const profileIconBtn = document.getElementById('profileIconBtn');
    const themeSwitch = document.getElementById('themeSwitch');
    
    // Modal elements
    const authModal = document.getElementById('authModal');
    const detailsModal = document.getElementById('detailsModal');
    const createPostModal = document.getElementById('createPostModal');
    
    // Form elements
    const loginForm = document.getElementById('loginFormElement');
    const registerForm = document.getElementById('registerFormElement');
    const postForm = document.getElementById('postForm');
    
    // Content containers
    const coursesGrid = document.getElementById('coursesGrid');
    const opportunitiesGrid = document.getElementById('opportunitiesGrid');
    const mentorsGrid = document.getElementById('mentorsGrid');
    const communityFeed = document.getElementById('communityFeed');

    // ==== STATE MANAGEMENT ====
    let currentUser = null;
    let userSavedItems = {
        courses: [],
        opportunities: [],
        mentors: []
    };
    let userPosts = [];

    // ==== MOCK DATA ====
    const mockData = {
        courses: [
            { id: 1, title: 'Introduction to Web Development', description: 'Learn HTML, CSS, and JavaScript fundamentals. Build responsive websites and interactive web applications from scratch.', category: 'coding', level: 'beginner', progress: 85, duration: '6 weeks', rating: 4.8 },
            { id: 2, title: 'Matric Maths Revision', description: 'Comprehensive Grade 12 mathematics revision covering algebra, calculus, statistics, and geometry with practice tests.', category: 'matric', level: 'intermediate', progress: 42, duration: '8 weeks', rating: 4.6 },
            { id: 3, title: 'Digital Marketing Fundamentals', description: 'Master SEO, social media marketing, content strategy, and analytics to build successful online campaigns.', category: 'business', level: 'beginner', progress: 0, duration: '4 weeks', rating: 4.7 },
            { id: 4, title: 'UX/UI Design Principles', description: 'Create user-centered designs using design thinking, prototyping, and usability testing methodologies.', category: 'creative', level: 'intermediate', progress: 60, duration: '5 weeks', rating: 4.9 },
            { id: 5, title: 'Introduction to Data Science', description: 'Learn Python, statistical analysis, and machine learning basics to extract insights from data.', category: 'stem', level: 'beginner', progress: 0, duration: '10 weeks', rating: 4.5 },
            { id: 6, title: 'Financial Literacy for Youth', description: 'Understand personal finance, budgeting, investing, and entrepreneurship to build wealth.', category: 'business', level: 'beginner', progress: 0, duration: '3 weeks', rating: 4.8 },
            { id: 7, title: 'Public Speaking Mastery', description: 'Overcome stage fright and deliver compelling presentations with confidence and impact.', category: 'soft-skills', level: 'intermediate', progress: 0, duration: '4 weeks', rating: 4.7 },
            { id: 8, title: 'Graphic Design with Adobe', description: 'Master Photoshop, Illustrator, and InDesign to create professional visual content.', category: 'creative', level: 'intermediate', progress: 0, duration: '8 weeks', rating: 4.6 },
            { id: 9, title: 'Python Programming Bootcamp', description: 'Complete Python programming course from basics to advanced topics including web development.', category: 'coding', level: 'beginner', progress: 0, duration: '12 weeks', rating: 4.9 },
            { id: 10, title: 'Photography & Visual Storytelling', description: 'Learn composition, lighting, editing, and storytelling through powerful visual imagery.', category: 'creative', level: 'beginner', progress: 0, duration: '6 weeks', rating: 4.5 }
        ],
        
        opportunities: [
            { id: 1, title: 'Junior Software Developer', company: 'Tech Solutions Inc.', location: 'Johannesburg, Gauteng', type: 'jobs', deadline: '2025-10-31', salary: 'R25,000 - R35,000', description: 'Join our dynamic development team working on cutting-edge web applications. Great learning environment with mentorship opportunities.' },
            { id: 2, title: 'Engineering Excellence Bursary', company: 'SA Engineering Council', location: 'National', type: 'bursaries', deadline: '2025-09-15', amount: 'Full Coverage + Stipend', description: 'Comprehensive bursary covering tuition, accommodation, books, and monthly allowance for engineering students.' },
            { id: 3, title: 'Digital Marketing Internship', company: 'Creative Digital Hub', location: 'Cape Town, Western Cape', type: 'internships', deadline: '2025-11-20', stipend: 'R8,000/month', description: 'Gain hands-on experience in SEO, social media management, and content creation at a leading agency.' },
            { id: 4, title: 'Full-Stack Development Learnership', company: 'Code Academy SA', location: 'Durban, KwaZulu-Natal', type: 'learnerships', deadline: '2025-10-01', stipend: 'R6,000/month', description: 'Intensive 12-month program with guaranteed job placement. Learn modern web development technologies.' },
            { id: 5, title: 'Community Education Volunteer', company: 'Hope Foundation', location: 'Eastern Cape', type: 'volunteering', deadline: '2025-12-31', benefits: 'Certificate + Transport', description: 'Help underprivileged communities access quality education. Make a real difference while gaining valuable experience.' },
            { id: 6, title: 'Actuarial Science Scholarship', company: 'Metropolitan Insurance', location: 'Cape Town, Western Cape', type: 'bursaries', deadline: '2025-10-15', amount: 'R150,000/year', description: 'Prestigious scholarship for top mathematical students pursuing actuarial science with internship opportunities.' },
            { id: 7, title: 'Marketing Coordinator', company: 'Brand Innovators', location: 'Pretoria, Gauteng', type: 'jobs', deadline: '2025-11-05', salary: 'R22,000 - R28,000', description: 'Creative role supporting marketing campaigns, event coordination, and brand management initiatives.' },
            { id: 8, title: 'IT Support Specialist Internship', company: 'TechConnect Solutions', location: 'Port Elizabeth, Eastern Cape', type: 'internships', deadline: '2025-11-25', stipend: 'R7,500/month', description: 'Learn network administration, troubleshooting, and customer support in a professional IT environment.' }
        ],
        
        mentors: [
            { id: 1, name: 'Sizwe Ngobeni', title: 'Senior Software Engineer', expertise: 'technology', company: 'Google South Africa', bio: 'Passionate about mentoring the next generation of developers. Specializing in cloud computing, backend systems, and career guidance in tech.', location: 'Online', experience: '8 years', languages: ['English', 'Zulu', 'Afrikaans'] },
            { id: 2, name: 'Lebo Khumalo', title: 'Business Development Director', expertise: 'business', company: 'Standard Bank', bio: 'Helping young entrepreneurs turn innovative ideas into successful businesses. Expert in market analysis, business strategy, and funding.', location: 'Johannesburg, Gauteng', experience: '12 years', languages: ['English', 'Sesotho'] },
            { id: 3, name: 'Jessica Lee', title: 'Civil Engineering Manager', expertise: 'engineering', company: 'SANRAL', bio: 'Leading major infrastructure projects across South Africa. Passionate about inspiring young engineers and promoting sustainable development.', location: 'Cape Town, Western Cape', experience: '15 years', languages: ['English', 'Afrikaans'] },
            { id: 4, name: 'Thandeka Zulu', title: 'HR Strategy Consultant', expertise: 'business', company: 'Deloitte', bio: 'Specializing in talent development and career coaching. Helping young professionals navigate their career paths and develop leadership skills.', location: 'Online', experience: '10 years', languages: ['English', 'Zulu', 'Xhosa'] },
            { id: 5, name: 'Musa Sithole', title: 'Lead Data Scientist', expertise: 'technology', company: 'Discovery', bio: 'Using data to solve real-world problems in healthcare and finance. Mentor aspiring data scientists and machine learning enthusiasts.', location: 'Sandton, Gauteng', experience: '9 years', languages: ['English', 'Zulu'] },
            { id: 6, name: 'Khanyi Mbatha', title: 'Investment Advisor', expertise: 'finance', company: 'Old Mutual', bio: 'Building financial literacy among young South Africans. Expert in investment planning, retirement funds, and wealth management.', location: 'Durban, KwaZulu-Natal', experience: '11 years', languages: ['English', 'Zulu'] }
        ],
        
        communityPosts: [
            { id: 1, author: 'Thabo Mokoena', type: 'achievement', content: "Just landed my dream job as a Software Developer at a fintech startup! The coding bootcamp and mentorship from this platform made all the difference. Thank you Mzansi Youth family! 🚀", likes: 15, comments: 3, timestamp: '2 hours ago' },
            { id: 2, author: 'Nomzamo Dube', type: 'question', content: "Hey everyone! I'm struggling with Grade 11 Physical Sciences, especially electricity and magnetism. Does anyone have good study resources or tips that helped them?", likes: 8, comments: 5, timestamp: '4 hours ago' },
            { id: 3, author: 'Kabelo Mthembu', type: 'general', content: "Super excited for the upcoming tech networking event in Joburg next week! Who else is going? Would love to connect with fellow developers.", likes: 20, comments: 1, timestamp: '6 hours ago' },
            { id: 4, author: 'Sipho Ngwenya', type: 'achievement', content: "Finally completed the Introduction to Web Development course! Built my first portfolio website. Feeling proud and ready for the next challenge!", likes: 12, comments: 2, timestamp: '1 day ago' },
            { id: 5, author: 'Lerato Mabaso', type: 'question', content: "What's the best way to prepare for technical interviews in the software industry? Any specific coding platforms you'd recommend?", likes: 6, comments: 4, timestamp: '1 day ago' },
            { id: 6, author: 'Zandile Hlatshwayo', type: 'tip', content: "Study tip: Use the Pomodoro Technique for Matric prep! 25 minutes focused study, 5-minute break. Game changer for my concentration levels!", likes: 9, comments: 7, timestamp: '2 days ago' }
        ]
    };

    // ==== UTILITY FUNCTIONS ====
    const showLoading = () => {
        loadingSpinner.style.display = 'flex';
    };

    const hideLoading = () => {
        loadingSpinner.style.display = 'none';
    };

    const showNotification = (message, type = 'success') => {
        const messageElement = notification.querySelector('.notification-message');
        const iconElement = notification.querySelector('.notification-icon');
        
        // Update icon based on type
        iconElement.className = `notification-icon fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}`;
        
        notification.className = `notification show ${type}`;
        messageElement.textContent = message;
        
        // Clear existing timeout
        clearTimeout(notification.hideTimeout);
        
        // Auto-hide after 4 seconds
        notification.hideTimeout = setTimeout(() => {
            notification.classList.remove('show');
        }, 4000);
    };

    const openModal = (modalElement) => {
        if (modalElement) {
            modalElement.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    };

    const closeModal = (modalElement) => {
        if (modalElement) {
            modalElement.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    // ==== NAVIGATION ====
    const showSection = (sectionId) => {
        showLoading();
        
        setTimeout(() => {
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(sectionId).classList.add('active');
            
            navLinks.forEach(link => {
                link.classList.toggle('active', link.dataset.section === sectionId);
            });
            
            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            hideLoading();
        }, 300);
    };

    const toggleMobileMenu = () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    };

    // ==== THEME MANAGEMENT ====
    const toggleTheme = () => {
        document.body.classList.toggle('dark-mode');
        const isDarkMode = document.body.classList.contains('dark-mode');
        
        // Save theme preference (in real app, this would go to backend)
        sessionStorage.setItem('darkMode', isDarkMode);
        
        showNotification(`Switched to ${isDarkMode ? 'dark' : 'light'} mode`, 'info');
    };

    // Load saved theme
    const savedTheme = sessionStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }

    // ==== USER MANAGEMENT ====
    const updateUIForUser = () => {
        if (currentUser) {
            // Update dashboard stats
            document.getElementById('totalCourses').textContent = userSavedItems.courses.length;
            document.getElementById('savedItems').textContent = userSavedItems.opportunities.length;
            document.getElementById('connections').textContent = userSavedItems.mentors.length;
            
            // Update dashboard lists
            updateDashboardLists();
        }
    };

    const updateDashboardLists = () => {
        const myCoursesList = document.getElementById('myCoursesList');
        const savedOpportunitiesList = document.getElementById('savedOpportunitiesList');
        const myMentorsList = document.getElementById('myMentorsList');

        // Update courses list
        if (userSavedItems.courses.length === 0) {
            myCoursesList.innerHTML = '<li>No courses enrolled yet. <a href="#education" data-target="education">Browse courses</a></li>';
        } else {
            myCoursesList.innerHTML = userSavedItems.courses.map(courseId => {
                const course = mockData.courses.find(c => c.id === courseId);
                return course ? `<li><strong>${course.title}</strong> - ${course.progress}% complete</li>` : '';
            }).join('');
        }

        // Update opportunities list
        if (userSavedItems.opportunities.length === 0) {
            savedOpportunitiesList.innerHTML = '<li>No opportunities saved yet. <a href="#opportunities" data-target="opportunities">Browse opportunities</a></li>';
        } else {
            savedOpportunitiesList.innerHTML = userSavedItems.opportunities.map(oppId => {
                const opp = mockData.opportunities.find(o => o.id === oppId);
                return opp ? `<li><strong>${opp.title}</strong> at ${opp.company}</li>` : '';
            }).join('');
        }

        // Update mentors list
        if (userSavedItems.mentors.length === 0) {
            myMentorsList.innerHTML = '<li>No mentor connections yet. <a href="#mentorship" data-target="mentorship">Find mentors</a></li>';
        } else {
            myMentorsList.innerHTML = userSavedItems.mentors.map(mentorId => {
                const mentor = mockData.mentors.find(m => m.id === mentorId);
                return mentor ? `<li><strong>${mentor.name}</strong> - ${mentor.title}</li>` : '';
            }).join('');
        }
    };

    const handleLogin = (formData) => {
        showLoading();
        
        // Simulate API call
        setTimeout(() => {
            currentUser = {
                name: 'Demo User',
                email: formData.email,
                joinDate: new Date().toISOString()
            };
            
            closeModal(authModal);
            hideLoading();
            showNotification('Welcome back! Login successful.', 'success');
            updateUIForUser();
            showSection('dashboard');
        }, 1000);
    };

    const handleRegister = (formData) => {
        showLoading();
        
        // Simulate API call
        setTimeout(() => {
            currentUser = {
                name: formData.fullName,
                email: formData.email,
                education: formData.education,
                joinDate: new Date().toISOString()
            };
            
            closeModal(authModal);
            hideLoading();
            showNotification(`Welcome to Mzansi Youth, ${formData.fullName}!`, 'success');
            updateUIForUser();
            showSection('dashboard');
        }, 1500);
    };

    // ==== CONTENT RENDERING ====
    const renderCourses = (courses = mockData.courses) => {
        if (!coursesGrid) return;
        
        coursesGrid.innerHTML = '';
        
        courses.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card card';
            card.innerHTML = `
                <i class="fas fa-book course-icon"></i>
                <h3>${course.title}</h3>
                <p>${course.description}</p>
                ${course.progress > 0 ? `
                    <div class="progress-container">
                        <div class="progress-label">
                            <span>Progress</span>
                            <span>${course.progress}%</span>
                        </div>
                        <div class="progress-bar-bg">
                            <div class="progress-bar" style="width: ${course.progress}%"></div>
                        </div>
                    </div>
                ` : ''}
                <div class="card-footer">
                    <div>
                        <span class="course-level">${course.level}</span>
                        <small style="display: block; margin-top: 0.5rem; color: var(--text-light);">
                            ${course.duration} • ⭐ ${course.rating}
                        </small>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-small btn-secondary view-details" data-id="${course.id}" data-type="course">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn btn-small btn-primary enroll-course" data-id="${course.id}">
                            <i class="fas fa-plus"></i> ${userSavedItems.courses.includes(course.id) ? 'Enrolled' : 'Enroll'}
                        </button>
                    </div>
                </div>
            `;
            coursesGrid.appendChild(card);
        });
    };

    const renderOpportunities = (opportunities = mockData.opportunities) => {
        if (!opportunitiesGrid) return;
        
        opportunitiesGrid.innerHTML = '';
        
        opportunities.forEach(opp => {
            const card = document.createElement('div');
            card.className = 'opportunity-card card';
            card.innerHTML = `
                <div class="opp-header">
                    <h3>${opp.title}</h3>
                    <span class="opp-type">${opp.type}</span>
                </div>
                <p class="opp-company"><i class="fas fa-building"></i> ${opp.company}</p>
                <p class="opp-location"><i class="fas fa-map-marker-alt"></i> ${opp.location}</p>
                ${opp.salary ? `<p class="opp-salary"><i class="fas fa-money-bill-wave"></i> ${opp.salary}</p>` : ''}
                ${opp.amount ? `<p class="opp-amount"><i class="fas fa-dollar-sign"></i> ${opp.amount}</p>` : ''}
                ${opp.stipend ? `<p class="opp-stipend"><i class="fas fa-coins"></i> ${opp.stipend}</p>` : ''}
                <div class="card-footer">
                    <span class="opp-deadline">Deadline: ${opp.deadline}</span>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn btn-small btn-secondary view-details" data-id="${opp.id}" data-type="opportunity">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn btn-small btn-primary save-opportunity" data-id="${opp.id}">
                            <i class="fas fa-bookmark"></i> ${userSavedItems.opportunities.includes(opp.id) ? 'Saved' : 'Save'}
                        </button>
                    </div>
                </div>
            `;
            opportunitiesGrid.appendChild(card);
        });
    };

    const renderMentors = (mentors = mockData.mentors) => {
        if (!mentorsGrid) return;
        
        mentorsGrid.innerHTML = '';
        
        mentors.forEach(mentor => {
            const card = document.createElement('div');
            card.className = 'mentor-card card';
            card.innerHTML = `
                <div class="mentor-header">
                    <i class="fas fa-user-circle mentor-avatar"></i>
                    <div>
                        <h3>${mentor.name}</h3>
                        <p class="mentor-title">${mentor.title}</p>
                        <p class="mentor-company" style="font-size: 0.85rem; color: var(--primary-color);">${mentor.company}</p>
                    </div>
                </div>
                <p class="mentor-expertise"><i class="fas fa-lightbulb"></i> ${mentor.expertise}</p>
                <p class="mentor-location"><i class="fas fa-map-marker-alt"></i> ${mentor.location}</p>
                <p class="mentor-bio">${mentor.bio}</p>
                <div class="card-footer">
                    <div>
                        <small style="color: var(--text-light);">${mentor.experience} experience</small>
                    </div>
                    <button class="btn btn-small btn-primary connect-mentor" data-id="${mentor.id}" data-name="${mentor.name}">
                        <i class="fas fa-handshake"></i> ${userSavedItems.mentors.includes(mentor.id) ? 'Connected' : 'Connect'}
                    </button>
                </div>
            `;
            mentorsGrid.appendChild(card);
        });
    };

    const renderCommunityPosts = (posts = mockData.communityPosts) => {
        if (!communityFeed) return;
        
        communityFeed.innerHTML = '';
        
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = `community-post card ${post.type}`;
            postElement.innerHTML = `
                <div class="post-header">
                    <i class="fas fa-user-circle post-avatar"></i>
                    <div>
                        <h4>${post.author}</h4>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <span class="post-type ${post.type}">${post.type}</span>
                            <small style="color: var(--text-light);">${post.timestamp}</small>
                        </div>
                    </div>
                </div>
                <p class="post-content">${post.content}</p>
                <div class="post-actions">
                    <button class="post-like-btn" data-id="${post.id}">
                        <i class="fas fa-thumbs-up"></i>
                        <span>${post.likes}</span>
                    </button>
                    <button class="post-comment-btn" data-id="${post.id}">
                        <i class="fas fa-comment"></i>
                        <span>${post.comments}</span>
                    </button>
                    <button class="post-share-btn" data-id="${post.id}">
                        <i class="fas fa-share"></i>
                        Share
                    </button>
                </div>
            `;
            communityFeed.appendChild(postElement);
        });
    };

    // ==== SEARCH & FILTER FUNCTIONALITY ====
    const filterCourses = () => {
        const searchTerm = document.getElementById('educationSearch')?.value.toLowerCase() || '';
        const categoryFilter = document.getElementById('educationFilter')?.value || 'all';
        
        const filtered = mockData.courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(searchTerm) || 
                                course.description.toLowerCase().includes(searchTerm);
            const matchesCategory = categoryFilter === 'all' || course.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
        
        renderCourses(filtered);
    };

    const filterOpportunities = () => {
        const searchTerm = document.getElementById('opportunitiesSearch')?.value.toLowerCase() || '';
        const typeFilter = document.getElementById('opportunitiesFilter')?.value || 'all';
        
        const filtered = mockData.opportunities.filter(opp => {
            const matchesSearch = opp.title.toLowerCase().includes(searchTerm) || 
                                opp.company.toLowerCase().includes(searchTerm) ||
                                opp.location.toLowerCase().includes(searchTerm);
            const matchesType = typeFilter === 'all' || opp.type === typeFilter;
            return matchesSearch && matchesType;
        });
        
        renderOpportunities(filtered);
    };

    const filterMentors = () => {
        const searchTerm = document.getElementById('mentorSearch')?.value.toLowerCase() || '';
        const expertiseFilter = document.getElementById('mentorFilter')?.value || 'all';
        
        const filtered = mockData.mentors.filter(mentor => {
            const matchesSearch = mentor.name.toLowerCase().includes(searchTerm) || 
                                mentor.title.toLowerCase().includes(searchTerm) ||
                                mentor.expertise.toLowerCase().includes(searchTerm);
            const matchesExpertise = expertiseFilter === 'all' || mentor.expertise.toLowerCase() === expertiseFilter;
            return matchesSearch && matchesExpertise;
        });
        
        renderMentors(filtered);
    };

    // ==== EVENT HANDLERS ====

    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showSection(link.dataset.section);
        });
    });

    // Mobile menu
    mobileMenuToggle?.addEventListener('click', toggleMobileMenu);

    // Theme switcher
    themeSwitch?.addEventListener('change', toggleTheme);

    // Profile button
    profileIconBtn?.addEventListener('click', () => {
        if (currentUser) {
            showSection('dashboard');
        } else {
            openModal(authModal);
        }
    });

    // Modal management
    document.addEventListener('click', (e) => {
        // Close modal when clicking close button or modal background
        if (e.target.classList.contains('close-btn')) {
            const modal = e.target.closest('.modal');
            closeModal(modal);
        }
        
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }

        // Handle section navigation from buttons
        if (e.target.dataset.target || e.target.closest('[data-target]')) {
            const target = e.target.dataset.target || e.target.closest('[data-target]').dataset.target;
            showSection(target);
        }

        // Handle view details
        if (e.target.closest('.view-details')) {
            handleViewDetails(e);
        }

        // Handle course enrollment
        if (e.target.closest('.enroll-course')) {
            handleCourseEnrollment(e);
        }

        // Handle opportunity saving
        if (e.target.closest('.save-opportunity')) {
            handleSaveOpportunity(e);
        }

        // Handle mentor connection
        if (e.target.closest('.connect-mentor')) {
            handleConnectMentor(e);
        }

        // Handle post interactions
        if (e.target.closest('.post-like-btn')) {
            handlePostLike(e);
        }
        
        if (e.target.closest('.post-comment-btn')) {
            handlePostComment(e);
        }
        
        if (e.target.closest('.post-share-btn')) {
            handlePostShare(e);
        }
    });

    // Auth tab switching
    document.querySelectorAll('.tab-btn, .switch-tab').forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const targetTab = button.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
            
            document.querySelector(`[data-tab="${targetTab}"]`).classList.add('active');
            document.getElementById(targetTab + 'Form').classList.add('active');
        });
    });

    // Form submissions
    loginForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(loginForm);
        const data = Object.fromEntries(formData);
        
        if (data.email && data.password) {
            handleLogin(data);
        } else {
            showNotification('Please fill in all fields', 'error');
        }
    });

    registerForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(registerForm);
        const data = Object.fromEntries(formData);
        
        if (data.fullName && data.email && data.education && data.password) {
            handleRegister(data);
        } else {
            showNotification('Please fill in all fields', 'error');
        }
    });

    // Create post functionality
    document.getElementById('createPostBtn')?.addEventListener('click', () => {
        if (!currentUser) {
            showNotification('Please login to create posts', 'info');
            openModal(authModal);
            return;
        }
        openModal(createPostModal);
    });

    document.getElementById('cancelPostBtn')?.addEventListener('click', () => {
        closeModal(createPostModal);
    });

    postForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const postType = document.getElementById('postType').value;
        const postContent = document.getElementById('postContent').value;
        
        if (postType && postContent.trim()) {
            handleCreatePost(postType, postContent);
        } else {
            showNotification('Please fill in all fields', 'error');
        }
    });

    // Search functionality
    document.getElementById('educationSearch')?.addEventListener('input', filterCourses);
    document.getElementById('educationFilter')?.addEventListener('change', filterCourses);
    
    document.getElementById('opportunitiesSearch')?.addEventListener('input', filterOpportunities);
    document.getElementById('opportunitiesFilter')?.addEventListener('change', filterOpportunities);
    
    document.getElementById('mentorSearch')?.addEventListener('input', filterMentors);
    document.getElementById('mentorFilter')?.addEventListener('change', filterMentors);

    // ==== DETAILED HANDLERS ====
    const handleViewDetails = (e) => {
        const button = e.target.closest('.view-details');
        if (!button) return;
        
        const id = parseInt(button.dataset.id);
        const type = button.dataset.type;
        let item;
        
        if (type === 'course') {
            item = mockData.courses.find(c => c.id === id);
        } else if (type === 'opportunity') {
            item = mockData.opportunities.find(o => o.id === id);
        }

        if (item) {
            const detailsContent = document.getElementById('detailsContent');
            if (type === 'course') {
                detailsContent.innerHTML = `
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <i class="fas fa-book" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                        <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${item.title}</h3>
                        <div style="display: flex; justify-content: center; gap: 1rem; margin-bottom: 1rem;">
                            <span class="course-level">${item.level}</span>
                            <span style="background: var(--secondary-color); color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.8rem;">${item.duration}</span>
                            <span style="background: var(--accent-color); color: white; padding: 0.3rem 0.8rem; border-radius: 15px; font-size: 0.8rem;">⭐ ${item.rating}</span>
                        </div>
                    </div>
                    <p style="margin-bottom: 1.5rem; line-height: 1.6;"><strong>Description:</strong> ${item.description}</p>
                    <p style="margin-bottom: 1.5rem;"><strong>Category:</strong> ${item.category}</p>
                    ${item.progress > 0 ? `
                        <div style="margin-bottom: 1.5rem;">
                            <p><strong>Your Progress:</strong></p>
                            <div class="progress-container">
                                <div class="progress-label">
                                    <span>Completed</span>
                                    <span>${item.progress}%</span>
                                </div>
                                <div class="progress-bar-bg">
                                    <div class="progress-bar" style="width: ${item.progress}%"></div>
                                </div>
                            </div>
                        </div>
                    ` : ''}
                    <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem;">
                        <button class="btn btn-primary enroll-course" data-id="${item.id}">
                            <i class="fas fa-play"></i> ${userSavedItems.courses.includes(item.id) ? 'Continue Learning' : 'Start Course'}
                        </button>
                        <button class="btn btn-outline" onclick="closeModal(document.getElementById('detailsModal'))">Close</button>
                    </div>
                `;
            } else if (type === 'opportunity') {
                detailsContent.innerHTML = `
                    <div style="text-align: center; margin-bottom: 2rem;">
                        <i class="fas fa-briefcase" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"></i>
                        <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem;">${item.title}</h3>
                        <span class="opp-type" style="font-size: 1rem; padding: 0.5rem 1rem;">${item.type}</span>
                    </div>
                    <div style="margin-bottom: 1.5rem;">
                        <p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-building"></i> Company:</strong> ${item.company}</p>
                        <p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-map-marker-alt"></i> Location:</strong> ${item.location}</p>
                        ${item.salary ? `<p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-money-bill-wave"></i> Salary:</strong> ${item.salary}</p>` : ''}
                        ${item.amount ? `<p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-dollar-sign"></i> Amount:</strong> ${item.amount}</p>` : ''}
                        ${item.stipend ? `<p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-coins"></i> Stipend:</strong> ${item.stipend}</p>` : ''}
                        <p style="margin-bottom: 0.5rem;"><strong><i class="fas fa-calendar"></i> Deadline:</strong> ${item.deadline}</p>
                    </div>
                    <p style="margin-bottom: 2rem; line-height: 1.6;"><strong>Description:</strong> ${item.description}</p>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button class="btn btn-primary" onclick="showNotification('Application submitted successfully!', 'success'); closeModal(document.getElementById('detailsModal'));">
                            <i class="fas fa-paper-plane"></i> Apply Now
                        </button>
                        <button class="btn btn-secondary save-opportunity" data-id="${item.id}">
                            <i class="fas fa-bookmark"></i> ${userSavedItems.opportunities.includes(item.id) ? 'Saved' : 'Save for Later'}
                        </button>
                    </div>
                `;
            }
            openModal(detailsModal);
        }
    };

    const handleCourseEnrollment = (e) => {
        const button = e.target.closest('.enroll-course');
        if (!button) return;
        
        const courseId = parseInt(button.dataset.id);
        const course = mockData.courses.find(c => c.id === courseId);
        
        if (!currentUser) {
            showNotification('Please login to enroll in courses', 'info');
            openModal(authModal);
            return;
        }

        if (!userSavedItems.courses.includes(courseId)) {
            userSavedItems.courses.push(courseId);
            showNotification(`Successfully enrolled in ${course.title}!`, 'success');
            button.innerHTML = '<i class="fas fa-check"></i> Enrolled';
            button.disabled = true;
            updateUIForUser();
        } else {
            showNotification(`Continue learning ${course.title}`, 'info');
        }
        
        // Close modal if open
        closeModal(detailsModal);
    };

    const handleSaveOpportunity = (e) => {
        const button = e.target.closest('.save-opportunity');
        if (!button) return;
        
        const oppId = parseInt(button.dataset.id);
        const opportunity = mockData.opportunities.find(o => o.id === oppId);
        
        if (!currentUser) {
            showNotification('Please login to save opportunities', 'info');
            openModal(authModal);
            return;
        }

        if (!userSavedItems.opportunities.includes(oppId)) {
            userSavedItems.opportunities.push(oppId);
            showNotification(`Saved ${opportunity.title} to your dashboard!`, 'success');
            button.innerHTML = '<i class="fas fa-check"></i> Saved';
            button.disabled = true;
            updateUIForUser();
        } else {
            showNotification('Opportunity already saved', 'info');
        }
    };

    const handleConnectMentor = (e) => {
        const button = e.target.closest('.connect-mentor');
        if (!button) return;
        
        const mentorId = parseInt(button.dataset.id);
        const mentorName = button.dataset.name;
        
        if (!currentUser) {
            showNotification('Please login to connect with mentors', 'info');
            openModal(authModal);
            return;
        }

        if (!userSavedItems.mentors.includes(mentorId)) {
            userSavedItems.mentors.push(mentorId);
            showNotification(`Successfully connected with ${mentorName}!`, 'success');
            button.innerHTML = '<i class="fas fa-check"></i> Connected';
            button.disabled = true;
            updateUIForUser();
        } else {
            showNotification(`You're already connected with ${mentorName}`, 'info');
        }
    };

    const handlePostLike = (e) => {
        const button = e.target.closest('.post-like-btn');
        if (!button) return;
        
        if (!currentUser) {
            showNotification('Please login to like posts', 'info');
            openModal(authModal);
            return;
        }

        const postId = parseInt(button.dataset.id);
        const post = mockData.communityPosts.find(p => p.id === postId);
        
        if (post) {
            post.likes++;
            button.classList.add('liked');
            button.querySelector('span').textContent = post.likes;
            showNotification('You liked this post!', 'success');
        }
    };

    const handlePostComment = (e) => {
        const button = e.target.closest('.post-comment-btn');
        if (!button) return;
        
        if (!currentUser) {
            showNotification('Please login to comment on posts', 'info');
            openModal(authModal);
            return;
        }

        const postId = parseInt(button.dataset.id);
        const post = mockData.communityPosts.find(p => p.id === postId);
        
        if (post) {
            post.comments++;
            button.querySelector('span').textContent = post.comments;
            showNotification('Comment added successfully!', 'success');
        }
    };

    const handlePostShare = (e) => {
        const button = e.target.closest('.post-share-btn');
        if (!button) return;
        
        if (navigator.share) {
            navigator.share({
                title: 'Mzansi Youth Community Post',
                text: 'Check out this post from the Mzansi Youth community!',
                url: window.location.href
            });
        } else {
            // Fallback for browsers that don't support Web Share API
            navigator.clipboard.writeText(window.location.href).then(() => {
                showNotification('Post link copied to clipboard!', 'success');
            }).catch(() => {
                showNotification('Unable to share post', 'error');
            });
        }
    };

    const handleCreatePost = (postType, content) => {
        if (!currentUser) {
            showNotification('Please login to create posts', 'info');
            return;
        }

        showLoading();
        
        // Simulate API call
        setTimeout(() => {
            const newPost = {
                id: mockData.communityPosts.length + 1,
                author: currentUser.name || 'Anonymous User',
                type: postType,
                content: content,
                likes: 0,
                comments: 0,
                timestamp: 'Just now'
            };
            
            mockData.communityPosts.unshift(newPost);
            userPosts.push(newPost.id);
            
            renderCommunityPosts(mockData.communityPosts);
            closeModal(createPostModal);
            hideLoading();
            
            // Reset form
            document.getElementById('postType').value = '';
            document.getElementById('postContent').value = '';
            
            showNotification('Post created successfully!', 'success');
            showSection('community');
        }, 800);
    };

    // My Posts functionality
    document.getElementById('myPostsBtn')?.addEventListener('click', () => {
        if (!currentUser) {
            showNotification('Please login to view your posts', 'info');
            openModal(authModal);
            return;
        }

        const myPosts = mockData.communityPosts.filter(post => 
            post.author === currentUser.name || userPosts.includes(post.id)
        );
        
        if (myPosts.length === 0) {
            showNotification('You haven\'t created any posts yet', 'info');
        } else {
            renderCommunityPosts(myPosts);
            showNotification(`Showing ${myPosts.length} of your posts`, 'info');
        }
    });

    // Events button functionality
    document.getElementById('eventsBtn')?.addEventListener('click', () => {
        showNotification('Events feature coming soon! Stay tuned for networking events and workshops.', 'info');
    });

    // Footer link handlers
    document.getElementById('helpCenterBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Help Center: For support, email info@mzansiyouth.co.za', 'info');
    });

    document.getElementById('contactBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Contact: info@mzansiyouth.co.za | +27 11 123 4567', 'info');
    });

    document.getElementById('privacyBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Privacy Policy: We protect your data and privacy', 'info');
    });

    document.getElementById('termsBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        showNotification('Terms of Service: Use our platform responsibly', 'info');
    });

    // ==== KEYBOARD NAVIGATION ====
    document.addEventListener('keydown', (e) => {
        // Close modals with Escape key
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal[style*="flex"]');
            if (openModal) {
                closeModal(openModal);
            }
        }
        
        // Quick navigation with number keys (when no input is focused)
        if (!document.activeElement.matches('input, textarea, select') && e.key >= '1' && e.key <= '6') {
            const sectionMap = {
                '1': 'home',
                '2': 'education', 
                '3': 'opportunities',
                '4': 'mentorship',
                '5': 'community',
                '6': 'dashboard'
            };
            showSection(sectionMap[e.key]);
        }
    });

    // ==== ADVANCED FEATURES ====
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);

    // Observe all cards for scroll animations
    const observeCards = () => {
        document.querySelectorAll('.card, .feature-card').forEach(card => {
            observer.observe(card);
        });
    };

    // Auto-save functionality (simulated)
    const autoSave = () => {
        if (currentUser) {
            // In a real app, this would sync with the backend
            sessionStorage.setItem('userSavedItems', JSON.stringify(userSavedItems));
            sessionStorage.setItem('userPosts', JSON.stringify(userPosts));
        }
    };

    // Load saved data
    const loadSavedData = () => {
        const saved = sessionStorage.getItem('userSavedItems');
        const posts = sessionStorage.getItem('userPosts');
        
        if (saved) {
            userSavedItems = JSON.parse(saved);
        }
        if (posts) {
            userPosts = JSON.parse(posts);
        }
    };

    // Search suggestions
    const setupSearchSuggestions = () => {
        const searchInputs = document.querySelectorAll('input[type="text"]');
        
        searchInputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.style.boxShadow = '0 0 0 4px rgba(46, 125, 50, 0.1)';
            });
            
            input.addEventListener('blur', () => {
                input.style.boxShadow = 'none';
            });
        });
    };

    // Performance optimization - debounced search
    const debounce = (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };

    // Apply debouncing to search functions
    const debouncedCourseFilter = debounce(filterCourses, 300);
    const debouncedOpportunityFilter = debounce(filterOpportunities, 300);
    const debouncedMentorFilter = debounce(filterMentors, 300);

    // Update search event listeners with debouncing
    document.getElementById('educationSearch')?.removeEventListener('input', filterCourses);
    document.getElementById('educationSearch')?.addEventListener('input', debouncedCourseFilter);
    
    document.getElementById('opportunitiesSearch')?.removeEventListener('input', filterOpportunities);
    document.getElementById('opportunitiesSearch')?.addEventListener('input', debouncedOpportunityFilter);
    
    document.getElementById('mentorSearch')?.removeEventListener('input', filterMentors);
    document.getElementById('mentorSearch')?.addEventListener('input', debouncedMentorFilter);

    // ==== ERROR HANDLING ====
    window.addEventListener('error', (e) => {
        console.error('Application Error:', e.error);
        showNotification('Something went wrong. Please try again.', 'error');
    });

    // ==== PROGRESSIVE ENHANCEMENT ====
    
    // Check for required features
    const checkBrowserSupport = () => {
        const features = {
            fetch: typeof fetch !== 'undefined',
            localStorage: typeof Storage !== 'undefined',
            flexbox: CSS.supports('display', 'flex'),
            grid: CSS.supports('display', 'grid')
        };
        
        const unsupported = Object.entries(features)
            .filter(([feature, supported]) => !supported)
            .map(([feature]) => feature);
            
        if (unsupported.length > 0) {
            console.warn('Unsupported features:', unsupported);
            showNotification('Some features may not work in your browser', 'info');
        }
    };

    // ==== INITIALIZATION ====
    const init = () => {
        console.log('🚀 Mzansi Youth Platform Initialized');
        
        // Check browser support
        checkBrowserSupport();
        
        // Load saved data
        loadSavedData();
        
        // Render initial content
        renderCourses();
        renderOpportunities();
        renderMentors();
        renderCommunityPosts();
        
        // Setup UI
        updateUIForUser();
        setupSearchSuggestions();
        observeCards();
        
        // Auto-save every 30 seconds
        setInterval(autoSave, 30000);
        
        hideLoading();
        
        // Welcome message
        setTimeout(() => {
            showNotification('Welcome to Mzansi Youth! Explore opportunities and connect with your community.', 'success');
        }, 1000);
    };

    // ==== GLOBAL FUNCTION EXPOSURE ====
    // Make functions available globally for inline event handlers
    window.showSection = showSection;
    window.showNotification = showNotification;
    window.openModal = openModal;
    window.closeModal = closeModal;

    // ==== START APPLICATION ====
    init();

    // ==== SERVICE WORKER REGISTRATION (Progressive Web App) ====
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('SW registered: ', registration);
                })
                .catch((registrationError) => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
});