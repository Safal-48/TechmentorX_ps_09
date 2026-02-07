const coursesData = [
    // Web Development (10 courses)
    {
        id: 1,
        title: "Complete HTML & CSS Masterclass",
        description: "Master the fundamentals of web design with modern HTML5 and CSS3 techniques.",
        category: "web",
        level: "beginner",
        duration: "8 hours",
        lessons: 45,
        price: "Free",
        image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800&q=80"
    },
    {
        id: 2,
        title: "JavaScript: From Zero to Hero",
        description: "Learn JavaScript from basics to advanced concepts including ES6+ features.",
        category: "web",
        level: "beginner",
        duration: "12 hours",
        lessons: 68,
        price: "₹1,799",
        image: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&q=80"
    },
    {
        id: 3,
        title: "React.js Complete Guide",
        description: "Build modern web applications with React, hooks, context, and Redux.",
        category: "web",
        level: "intermediate",
        duration: "15 hours",
        lessons: 92,
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80"
    },
    {
        id: 4,
        title: "Vue.js for Beginners",
        description: "Create interactive UIs with Vue.js, Vuex, and Vue Router.",
        category: "web",
        level: "beginner",
        duration: "10 hours",
        lessons: 55,
        price: "₹1,999",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80"
    },
    {
        id: 5,
        title: "Angular Framework Essentials",
        description: "Build enterprise applications with Angular and TypeScript.",
        category: "web",
        level: "intermediate",
        duration: "14 hours",
        lessons: 78,
        price: "₹2,699",
        image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80"
    },
    {
        id: 6,
        title: "Node.js & Express Backend",
        description: "Create powerful backend applications with Node.js and Express.",
        category: "web",
        level: "intermediate",
        duration: "13 hours",
        lessons: 72,
        price: "₹2,299",
        image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80"
    },
    {
        id: 7,
        title: "Next.js Full-Stack Development",
        description: "Build production-ready apps with Next.js, SSR, and API routes.",
        category: "web",
        level: "advanced",
        duration: "16 hours",
        lessons: 95,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80"
    },
    {
        id: 8,
        title: "Full-Stack Web Development Bootcamp",
        description: "Complete MERN stack course from frontend to deployment.",
        category: "web",
        level: "intermediate",
        duration: "40 hours",
        lessons: 220,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
    },
    {
        id: 9,
        title: "GraphQL API Development",
        description: "Master GraphQL APIs with Apollo Server and client integration.",
        category: "web",
        level: "advanced",
        duration: "11 hours",
        lessons: 58,
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80"
    },
    {
        id: 10,
        title: "Web Security & Authentication",
        description: "Implement secure authentication, JWT, OAuth, and best practices.",
        category: "web",
        level: "advanced",
        duration: "9 hours",
        lessons: 48,
        price: "₹2,299",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80"
    },
    
    // Programming Languages (9 courses)
    {
        id: 11,
        title: "Python Programming Fundamentals",
        description: "Learn Python from scratch with hands-on projects and exercises.",
        category: "programming",
        level: "beginner",
        duration: "14 hours",
        lessons: 85,
        price: "₹1,999",
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80"
    },
    {
        id: 12,
        title: "Java Complete Developer Course",
        description: "Master Java programming with OOP, collections, and frameworks.",
        category: "programming",
        level: "intermediate",
        duration: "18 hours",
        lessons: 105,
        price: "₹2,699",
        image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80"
    },
    {
        id: 13,
        title: "C++ for Competitive Programming",
        description: "Advanced C++ concepts, STL, and problem-solving techniques.",
        category: "programming",
        level: "advanced",
        duration: "16 hours",
        lessons: 92,
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80"
    },
    {
        id: 14,
        title: "Go Programming Language",
        description: "Build scalable applications with Go's simplicity and performance.",
        category: "programming",
        level: "intermediate",
        duration: "12 hours",
        lessons: 65,
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=80"
    },
    {
        id: 15,
        title: "Rust: Systems Programming",
        description: "Learn Rust for safe, concurrent systems programming.",
        category: "programming",
        level: "advanced",
        duration: "15 hours",
        lessons: 78,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800&q=80"
    },
    {
        id: 16,
        title: "TypeScript Masterclass",
        description: "Type-safe JavaScript development with TypeScript.",
        category: "programming",
        level: "intermediate",
        duration: "10 hours",
        lessons: 52,
        price: "₹2,299",
        image: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=800&q=80"
    },
    {
        id: 17,
        title: "Kotlin for Android & Backend",
        description: "Modern programming with Kotlin for mobile and server-side.",
        category: "programming",
        level: "intermediate",
        duration: "13 hours",
        lessons: 70,
        price: "₹2,499",
        image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=800&q=80"
    },
    {
        id: 18,
        title: "Data Structures & Algorithms",
        description: "Master DSA concepts essential for coding interviews.",
        category: "programming",
        level: "intermediate",
        duration: "25 hours",
        lessons: 145,
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=80"
    },
    {
        id: 19,
        title: "Design Patterns in Software",
        description: "Learn essential design patterns for clean, maintainable code.",
        category: "programming",
        level: "advanced",
        duration: "11 hours",
        lessons: 58,
        price: "₹2,699",
        image: "https://images.unsplash.com/photo-1484417894907-623942c8ee29?w=800&q=80"
    },
    
    // Data Science & AI (9 courses)
    {
        id: 20,
        title: "Machine Learning A-Z",
        description: "Complete ML course covering algorithms, models, and real projects.",
        category: "data",
        level: "intermediate",
        duration: "22 hours",
        lessons: 125,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80"
    },
    {
        id: 21,
        title: "Deep Learning with TensorFlow",
        description: "Build neural networks with TensorFlow and Keras.",
        category: "data",
        level: "advanced",
        duration: "20 hours",
        lessons: 110,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80"
    },
    {
        id: 22,
        title: "PyTorch for Deep Learning",
        description: "Master PyTorch for building and deploying neural networks.",
        category: "data",
        level: "advanced",
        duration: "18 hours",
        lessons: 95,
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80"
    },
    {
        id: 23,
        title: "Data Analysis with Python",
        description: "Analyze data using Pandas, NumPy, and visualization libraries.",
        category: "data",
        level: "beginner",
        duration: "15 hours",
        lessons: 82,
        price: "₹2,299",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
    },
    {
        id: 24,
        title: "Natural Language Processing",
        description: "Build NLP applications with NLTK, spaCy, and transformers.",
        category: "data",
        level: "advanced",
        duration: "17 hours",
        lessons: 88,
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1675557009875-dc689f9b8e40?w=800&q=80"
    },
    {
        id: 25,
        title: "Computer Vision Mastery",
        description: "Image processing and object detection with OpenCV and YOLO.",
        category: "data",
        level: "advanced",
        duration: "19 hours",
        lessons: 102,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&q=80"
    },
    {
        id: 26,
        title: "Data Science for Beginners",
        description: "Introduction to data science, statistics, and Python basics.",
        category: "data",
        level: "beginner",
        duration: "12 hours",
        lessons: 65,
        price: "₹1,799",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
    },
    {
        id: 27,
        title: "Big Data with Apache Spark",
        description: "Process large-scale data with Spark and PySpark.",
        category: "data",
        level: "advanced",
        duration: "16 hours",
        lessons: 85,
        price: "₹2,799",
        image: "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80"
    },
    {
        id: 28,
        title: "AI & Ethics in Technology",
        description: "Understand responsible AI development and ethical considerations.",
        category: "data",
        level: "intermediate",
        duration: "8 hours",
        lessons: 42,
        price: "₹1,899",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
    },
    
    // Mobile Development (7 courses)
    {
        id: 29,
        title: "React Native Mobile Apps",
        description: "Build cross-platform mobile apps with React Native.",
        category: "mobile",
        level: "intermediate",
        duration: "16 hours",
        lessons: 90,
        price: "₹2,799",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80"
    },
    {
        id: 30,
        title: "Flutter Complete Course",
        description: "Create beautiful mobile apps with Flutter and Dart.",
        category: "mobile",
        level: "intermediate",
        duration: "18 hours",
        lessons: 105,
        price: "₹2,899",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80"
    },
    {
        id: 31,
        title: "iOS Development with Swift",
        description: "Build native iOS apps using Swift and SwiftUI.",
        category: "mobile",
        level: "intermediate",
        duration: "20 hours",
        lessons: 115,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1621839673705-6617adf9e890?w=800&q=80"
    },
    {
        id: 32,
        title: "Android Development Masterclass",
        description: "Create powerful Android apps with Kotlin and Jetpack Compose.",
        category: "mobile",
        level: "intermediate",
        duration: "22 hours",
        lessons: 125,
        price: "₹2,999",
        image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=800&q=80"
    },
    {
        id: 33,
        title: "Mobile UI/UX Design",
        description: "Design stunning mobile interfaces with Figma and best practices.",
        category: "mobile",
        level: "beginner",
        duration: "10 hours",
        lessons: 52,
        price: "₹1,999",
        image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&q=80"
    },
    {
        id: 34,
        title: "Mobile App Testing & Deployment",
        description: "Test, optimize, and deploy mobile apps to app stores.",
        category: "mobile",
        level: "intermediate",
        duration: "8 hours",
        lessons: 45,
        price: "₹1,799",
        image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80"
    },
    {
        id: 35,
        title: "Progressive Web Apps (PWA)",
        description: "Build web apps that work like native mobile applications.",
        category: "mobile",
        level: "advanced",
        duration: "12 hours",
        lessons: 62,
        price: "₹2,599",
        image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80"
    }
];

// State Management
let enrolledCourses = JSON.parse(localStorage.getItem('enrolledCourses')) || [];
let courseProgress = JSON.parse(localStorage.getItem('courseProgress')) || {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCourses(coursesData);
    renderEnrolledCourses();
    initializeFilters();
    initializeChatbot();
});

// Render Courses
function renderCourses(courses) {
    const coursesGrid = document.getElementById('coursesGrid');
    const noResults = document.getElementById('noResults');
    
    if (courses.length === 0) {
        coursesGrid.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }
    
    coursesGrid.style.display = 'grid';
    noResults.style.display = 'none';
    
    coursesGrid.innerHTML = courses.map(course => {
        const isEnrolled = enrolledCourses.includes(course.id);
        return `
            <div class="course-card" data-testid="course-card-${course.id}">
                <img src="${course.image}" alt="${course.title}" class="course-image">
                <div class="course-content">
                    <div class="course-header">
                        <span class="course-category" data-testid="course-category-${course.id}">${getCategoryName(course.category)}</span>
                        <span class="course-level" data-testid="course-level-${course.id}">${course.level}</span>
                    </div>
                    <h3 class="course-title" data-testid="course-title-${course.id}">${course.title}</h3>
                    <p class="course-description" data-testid="course-description-${course.id}">${course.description}</p>
                    <div class="course-meta">
                        <div class="course-meta-item" data-testid="course-duration-${course.id}">
                            <i class="fas fa-clock"></i>
                            <span>${course.duration}</span>
                        </div>
                        <div class="course-meta-item" data-testid="course-lessons-${course.id}">
                            <i class="fas fa-book"></i>
                            <span>${course.lessons} lessons</span>
                        </div>
                    </div>
                    <div class="course-footer">
                        <div class="course-price" data-testid="course-price-${course.id}">${course.price}</div>
                        <button 
                            class="enroll-btn ${isEnrolled ? 'enrolled' : ''}" 
                            data-testid="enroll-btn-${course.id}"
                            onclick="toggleEnrollment(${course.id})"
                        >
                            ${isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'web': 'Web Dev',
        'programming': 'Programming',
        'data': 'Data & AI',
        'mobile': 'Mobile'
    };
    return names[category] || category;
}

// Toggle Enrollment
function toggleEnrollment(courseId) {
    const index = enrolledCourses.indexOf(courseId);
    
    if (index === -1) {
        enrolledCourses.push(courseId);
        courseProgress[courseId] = 0;
        showNotification('Course enrolled successfully! 🎉', 'success');
    } else {
        enrolledCourses.splice(index, 1);
        delete courseProgress[courseId];
        showNotification('Course removed from learning path', 'info');
    }
    
    localStorage.setItem('enrolledCourses', JSON.stringify(enrolledCourses));
    localStorage.setItem('courseProgress', JSON.stringify(courseProgress));
    
    renderCourses(getFilteredCourses());
    renderEnrolledCourses();
}

// Render Enrolled Courses
function renderEnrolledCourses() {
    const enrolledContainer = document.getElementById('enrolledCourses');
    
    if (enrolledCourses.length === 0) {
        enrolledContainer.innerHTML = `
            <div class="empty-state" data-testid="empty-state">
                <i class="fas fa-graduation-cap"></i>
                <p>No enrolled courses yet. Start learning today!</p>
            </div>
        `;
        return;
    }
    
    const enrolled = coursesData.filter(c => enrolledCourses.includes(c.id));
    
    enrolledContainer.innerHTML = enrolled.map(course => {
        const progress = courseProgress[course.id] || 0;
        return `
            <div class="enrolled-card" data-testid="enrolled-card-${course.id}">
                <img src="${course.image}" alt="${course.title}" class="course-image">
                <div class="course-content">
                    <h3 class="course-title" data-testid="enrolled-title-${course.id}">${course.title}</h3>
                    <div class="progress-section">
                        <div class="progress-label">
                            <span>Progress</span>
                            <span data-testid="progress-value-${course.id}">${progress}%</span>
                        </div>
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                    </div>
                    <button 
                        class="continue-btn" 
                        data-testid="continue-btn-${course.id}"
                        onclick="continueLesson(${course.id})"
                    >
                        ${progress === 0 ? 'Start Learning' : 'Continue Learning'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Continue Lesson
function continueLesson(courseId) {
    const currentProgress = courseProgress[courseId] || 0;
    const newProgress = Math.min(currentProgress + 10, 100);
    
    courseProgress[courseId] = newProgress;
    localStorage.setItem('courseProgress', JSON.stringify(courseProgress));
    
    renderEnrolledCourses();
    
    if (newProgress === 100) {
        showNotification('Congratulations! Course completed! 🎓', 'success');
    } else {
        showNotification('Progress updated! Keep learning! 📚', 'success');
    }
}

// Initialize Filters
function initializeFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    
    searchInput.addEventListener('input', () => {
        renderCourses(getFilteredCourses());
    });
    
    categoryFilter.addEventListener('change', () => {
        renderCourses(getFilteredCourses());
    });
    
    levelFilter.addEventListener('change', () => {
        renderCourses(getFilteredCourses());
    });
}

// Get Filtered Courses
function getFilteredCourses() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const level = document.getElementById('levelFilter').value;
    
    return coursesData.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) || 
                            course.description.toLowerCase().includes(searchTerm);
        const matchesCategory = category === 'all' || course.category === category;
        const matchesLevel = level === 'all' || course.level === level;
        
        return matchesSearch && matchesCategory && matchesLevel;
    });
}

// Chatbot Functionality
function initializeChatbot() {
    const chatbotBtn = document.getElementById('chatbotBtn');
    const chatbotModal = document.getElementById('chatbotModal');
    const closeChatbot = document.getElementById('closeChatbot');
    const sendMessage = document.getElementById('sendMessage');
    const chatbotInput = document.getElementById('chatbotInput');
    
    chatbotBtn.addEventListener('click', () => {
        chatbotModal.classList.toggle('active');
    });
    
    closeChatbot.addEventListener('click', () => {
        chatbotModal.classList.remove('active');
    });
    
    sendMessage.addEventListener('click', () => {
        const message = chatbotInput.value.trim();
        if (message) {
            addUserMessage(message);
            chatbotInput.value = '';
            setTimeout(() => handleBotResponse(message), 500);
        }
    });
    
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage.click();
        }
    });
    
    // Quick action buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('quick-btn')) {
            const action = e.target.getAttribute('data-action');
            handleQuickAction(action);
        }
    });
}

// Add User Message
function addUserMessage(message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageHTML = `
        <div class="user-message" data-testid="user-message">
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        </div>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Add Bot Message
function addBotMessage(message) {
    const messagesContainer = document.getElementById('chatbotMessages');
    const messageHTML = `
        <div class="bot-message" data-testid="bot-message">
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <p>${message}</p>
            </div>
        </div>
    `;
    messagesContainer.insertAdjacentHTML('beforeend', messageHTML);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Handle Bot Response
function handleBotResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Course recommendations
    if (message.includes('recommend') || message.includes('suggest') || message.includes('course')) {
        if (message.includes('beginner') || message.includes('start')) {
            addBotMessage("For beginners, I recommend starting with:\n\n📚 HTML & CSS Masterclass (Free)\n🐍 Python Programming Fundamentals (₹1,999)\n📱 Mobile UI/UX Design (₹1,999)\n\nThese courses provide a solid foundation!");
        } else if (message.includes('web')) {
            addBotMessage("For web development, check out:\n\n⚛️ React.js Complete Guide (₹2,499)\n🚀 Next.js Full-Stack Development (₹2,999)\n🔐 Web Security & Authentication (₹2,299)\n\nThese will make you a web dev pro!");
        } else if (message.includes('ai') || message.includes('machine learning') || message.includes('data')) {
            addBotMessage("For AI and Data Science:\n\n🤖 Machine Learning A-Z (₹2,999)\n🧠 Deep Learning with TensorFlow (₹2,999)\n💬 Natural Language Processing (₹2,899)\n\nThese are perfect for AI enthusiasts!");
        } else if (message.includes('mobile')) {
            addBotMessage("For mobile development:\n\n📱 React Native Mobile Apps (₹2,799)\n🎨 Flutter Complete Course (₹2,899)\n🍎 iOS Development with Swift (₹2,999)\n\nBuild amazing mobile apps!");
        } else {
            addBotMessage("I can recommend courses based on your interests! We have 35+ courses in:\n\n🌐 Web Development\n💻 Programming Languages\n🤖 Data Science & AI\n📱 Mobile Development\n\nWhat area interests you?");
        }
    }
    // Enrollment help
    else if (message.includes('enroll') || message.includes('join') || message.includes('sign up')) {
        addBotMessage("Enrolling is easy! 🎓\n\n1. Browse courses in the catalog\n2. Click 'Enroll Now' on any course\n3. Start learning immediately\n4. Track your progress in 'My Learning'\n\nAll courses are instantly accessible!");
    }
    // Progress tracking
    else if (message.includes('progress') || message.includes('track')) {
        const enrolledCount = enrolledCourses.length;
        if (enrolledCount === 0) {
            addBotMessage("You haven't enrolled in any courses yet. Start your learning journey today! 🚀");
        } else {
            const completedCourses = Object.values(courseProgress).filter(p => p === 100).length;
            addBotMessage(`Your Learning Stats:\n\n📚 Enrolled Courses: ${enrolledCount}\n✅ Completed: ${completedCourses}\n🎯 In Progress: ${enrolledCount - completedCourses}\n\nKeep up the great work!`);
        }
    }
    // Platform features
    else if (message.includes('feature') || message.includes('how') || message.includes('work')) {
        addBotMessage("EduCore Features:\n\n🔍 Smart Search & Filters\n📊 Progress Tracking\n🎯 35+ Expert Courses\n💾 Auto-save Progress\n🎨 Beautiful Dark UI\n🤖 AI Assistant (me!)\n\nEverything you need for effective learning!");
    }
    // Pricing
    else if (message.includes('price') || message.includes('cost') || message.includes('free')) {
        addBotMessage("We offer courses at various price points:\n\n✨ Free courses available\n💰 Paid courses from ₹1,500-₹3,000\n🎁 Some beginner courses are FREE\n\nQuality education accessible to everyone!");
    }
    // Greetings
    else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
        addBotMessage("Hello! 👋 I'm EduBot, your learning companion. I can help you with:\n\n📚 Course recommendations\n✅ Enrollment guidance\n📊 Progress tracking\n❓ Platform questions\n\nHow can I assist you today?");
    }
    // Thanks
    else if (message.includes('thank') || message.includes('thanks')) {
        addBotMessage("You're welcome! 😊 Happy learning! Feel free to ask if you need anything else.");
    }
    // Default response
    else {
        addBotMessage("I'm here to help! You can ask me about:\n\n• Course recommendations\n• How to enroll\n• Tracking your progress\n• Platform features\n• Pricing information\n\nWhat would you like to know?");
    }
}

// Handle Quick Actions
function handleQuickAction(action) {
    switch(action) {
        case 'recommend':
            addUserMessage('Can you recommend some courses?');
            setTimeout(() => handleBotResponse('recommend courses'), 500);
            break;
        case 'progress':
            addUserMessage('Show me my progress');
            setTimeout(() => handleBotResponse('show progress'), 500);
            break;
        case 'enroll':
            addUserMessage('How do I enroll in a course?');
            setTimeout(() => handleBotResponse('how to enroll'), 500);
            break;
    }
}

// Show Notification
function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 2rem;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'rgba(0, 240, 255, 0.2)' : 'rgba(184, 79, 255, 0.2)'};
        border: 2px solid ${type === 'success' ? 'var(--neon-cyan)' : 'var(--neon-purple)'};
        border-radius: 12px;
        color: var(--text-primary);
        font-weight: 600;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 20px ${type === 'success' ? 'rgba(0, 240, 255, 0.3)' : 'rgba(184, 79, 255, 0.3)'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);