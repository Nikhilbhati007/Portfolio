document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Theme Toggle System
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    htmlElement.setAttribute('data-theme', initialTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
    });

    /* ==========================================================================
       2. Mobile Menu System
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMobileMenu = () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    };
    
    mobileToggle.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    /* ==========================================================================
       3. Typing Hero Animation
       ========================================================================== */
    const typingSpan = document.getElementById('typing-text');
    const words = [
        "B.Tech CSE Student", 
        "Competitive Programmer", 
        "Machine Learning Enthusiast", 
        "Web Developer"
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    const typeAnimation = () => {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // faster deleting
        } else {
            typingSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // normal typing speed
        }
        
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 300; // Pause before typing next word
        }
        
        setTimeout(typeAnimation, typingSpeed);
    };
    
    if (typingSpan) {
        typeAnimation();
    }

    /* ==========================================================================
       4. Active Navigation State on Scroll & Scroll Revels
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const scrollMonitor = () => {
        const scrollPosition = window.scrollY + 200; // Offset for headers
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (correspondingLink) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    correspondingLink.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', scrollMonitor);

    // Scroll Reveal (Fade In On Scroll) using Intersection Observer
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Stop observing once loaded
            }
        });
    }, {
        threshold: 0.1, // trigger when 10% visible
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       5. Timeline Tab Switcher
       ========================================================================== */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const timelineContents = document.querySelectorAll('.timeline-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle active tabs button state
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Toggle active timeline sections
            timelineContents.forEach(content => {
                if (content.getAttribute('id') === targetTab) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        });
    });

    // Experience/Education Accordion expand logic
    const timelineToggleBtns = document.querySelectorAll('.btn-text-toggle');
    
    timelineToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const timelineBox = btn.closest('.timeline-box');
            const timelineItem = btn.closest('.timeline-item');
            const detailsSection = timelineBox.querySelector('.timeline-expandable');
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            
            // Close all other expandable panels within this timeline list first (accordion effect)
            const parentTimeline = timelineItem.closest('.timeline');
            parentTimeline.querySelectorAll('.timeline-item').forEach(item => {
                if (item !== timelineItem) {
                    item.classList.remove('active-timeline-item');
                    const otherBtn = item.querySelector('.btn-text-toggle');
                    if (otherBtn) {
                        otherBtn.setAttribute('aria-expanded', 'false');
                        otherBtn.innerHTML = 'Show More <i class="fa-solid fa-chevron-down"></i>';
                    }
                    const otherExp = item.querySelector('.timeline-expandable');
                    if (otherExp) otherExp.classList.remove('open');
                }
            });

            // Toggle current panel
            if (isExpanded) {
                btn.setAttribute('aria-expanded', 'false');
                btn.innerHTML = 'Show More <i class="fa-solid fa-chevron-down"></i>';
                detailsSection.classList.remove('open');
                timelineItem.classList.remove('active-timeline-item');
            } else {
                btn.setAttribute('aria-expanded', 'true');
                btn.innerHTML = 'Show Less <i class="fa-solid fa-chevron-up"></i>';
                detailsSection.classList.add('open');
                timelineItem.classList.add('active-timeline-item');
            }
        });
    });

    /* ==========================================================================
       6. Project & Blog Data, Filters & Detail Modal System
       ========================================================================== */
    const projectData = [
        {
            id: 1,
            title: "Moodify Music Player",
            category: "webapp",
            content: `
                <span class="modal-article-category">Web App & AI</span>
                <h1 class="modal-article-title" id="modal-title">Moodify Music Player</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-solid fa-code"></i> Tech Stack: Python, OpenCV, TensorFlow, Spotipy API</span>
                </div>
                <div class="modal-article-content">
                    <p><strong>Moodify</strong> is an AI-powered mood-based music recommendation engine. It detects the user's emotional state by scanning their facial expressions via a webcam and curates custom audio tracks matching their mood.</p>
                    
                    <h3>Key Features</h3>
                    <ul>
                        <li><strong>Computer Vision Pipeline</strong>: Implements real-time webcam captures utilizing OpenCV grids.</li>
                        <li><strong>Emotion Classification</strong>: Employs deep learning models trained to classify primary facial expressions (Happy, Sad, Angry, Neutral) with high accuracy.</li>
                        <li><strong>Playlist Curation Integration</strong>: Syncs with music streaming APIs (such as Spotify) to dynamically compile and stream emotion-specific tracks.</li>
                    </ul>
                    
                    <h3>Project Pipeline</h3>
                    <p>The system executes an end-to-end pipeline: capturing visual inputs via OpenCV → identifying face boxes → classifying emotional weights via CNN models → mapping emotions to audio parameters → triggering playlist streams. This provides a highly personalized, zero-click listening experience.</p>
                </div>
            `
        },
        {
            id: 2,
            title: "AI Booth Management",
            category: "api",
            content: `
                <span class="modal-article-category">Cloud & APIs</span>
                <h1 class="modal-article-title" id="modal-title">AI Booth Management System</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-solid fa-code"></i> Tech Stack: Python, LLM Integration (OpenAI/Claude), NLP, REST APIs</span>
                </div>
                <div class="modal-article-content">
                    <p>This project is an intelligent <strong>AI-Powered Booth Management System</strong> designed to automate visitor interactions, resolve product queries, and automate lead captures during corporate events.</p>
                    
                    <h3>Key Features</h3>
                    <ul>
                        <li><strong>Conversational Agent</strong>: Built a natural language processing assistant capable of answering visitor queries with contextual company details.</li>
                        <li><strong>Intelligent Query Routing</strong>: Automatically determines query complexity; simple FAQs are answered by the bot, while complex queries are routed to human operators.</li>
                        <li><strong>Automated Lead Capture</strong>: Collects contact info, builds visitor interest profiles, and schedules post-event follow-up tasks to maximize event returns.</li>
                    </ul>
                    
                    <h3>Backend Architecture</h3>
                    <p>Developed using a Python-based microservice architecture, exposing structured REST API endpoints. The system connects to cloud databases to store lead profiles and utilizes secure webhook routes for instant notification updates.</p>
                </div>
            `
        },
        {
            id: 3,
            title: "DSA & Problem Solving",
            category: "design",
            content: `
                <span class="modal-article-category">DSA Coding</span>
                <h1 class="modal-article-title" id="modal-title">Algorithms & Data Structures Portfolio</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-solid fa-code"></i> Profiles: CodeChef (2-Star), LeetCode (250+), GFG (150+)</span>
                </div>
                <div class="modal-article-content">
                    <p>A repository showcasing optimized solutions to complex algorithmic challenges, highlighting clean coding habits and time/space complexity focus.</p>
                    
                    <h3>Milestones</h3>
                    <ul>
                        <li><strong>LeetCode (250+ Solved)</strong>: Solved problems spanning arrays, dynamic programming, recursive backtracking, tree traversals, and graphs.</li>
                        <li><strong>GeeksforGeeks (150+ Solved)</strong>: Solved core CS challenge worksheets covering structures, custom heaps, and system heaps.</li>
                        <li><strong>CodeChef (2-Star Rated)</strong>: Regularly competes in timed monthly contests to practice optimization under pressure.</li>
                    </ul>
                    
                    <h3>Optimization Principles</h3>
                    <p>Every solution undergoes rigorous optimization, analyzing big-O execution limits. Code structures leverage custom hash maps, binary heaps, and search tables to achieve peak time and memory metrics.</p>
                </div>
            `
        }
    ];

    const blogData = [
        {
            id: 1,
            title: "Mastering CSS Container Queries",
            category: "frontend",
            date: "May 24, 2026",
            readTime: "5 min read",
            excerpt: "A complete guide to designing container-relative layout elements without breaking page margins or relying on viewport queries.",
            content: `
                <span class="modal-article-category">Frontend</span>
                <h1 class="modal-article-title" id="modal-title">Mastering CSS Container Queries</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-regular fa-calendar"></i> May 24, 2026</span>
                    <span><i class="fa-regular fa-clock"></i> 5 min read</span>
                </div>
                <div class="modal-article-content">
                    <p>For years, responsive design has meant using <strong>media queries</strong> to resize elements based on the dimensions of the browser window. However, in modern component-driven architectures, we often need layouts that adjust depending on the size of their parent container instead of the whole screen.</p>
                    
                    <p>That is where CSS Container Queries come in. This breakthrough feature allows us to write design logic directly linked to component containers.</p>
                    
                    <h3>Declaring a Container Context</h3>
                    <p>First, specify which parent HTML elements should act as a container. We use the <code>container-type</code> property:</p>
                    <pre><code>.card-container {
  container-type: inline-size;
  container-name: card-grid;
}</code></pre>
                    
                    <h3>Writing the Query</h3>
                    <p>Now, any child element inside that container can query it using <code>@container</code> rules:</p>
                    <pre><code>@container card-grid (min-width: 400px) {
  .card-layout {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 20px;
  }
}</code></pre>
                    
                    <p>With this layout structure, you can place this card container in a thin sidebar or a wide main content section, and it will adapt perfectly without you needing to write hundreds of screen-specific break media queries.</p>
                </div>
            `
        },
        {
            id: 2,
            title: "Building Scalable Web Sockets",
            category: "backend",
            date: "April 12, 2026",
            readTime: "8 min read",
            excerpt: "How to orchestrate multiple real-time WebSocket servers handling user channels with Redis adapters and sticky session servers.",
            content: `
                <span class="modal-article-category">Backend</span>
                <h1 class="modal-article-title" id="modal-title">Building Scalable Web Sockets</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-regular fa-calendar"></i> April 12, 2026</span>
                    <span><i class="fa-regular fa-clock"></i> 8 min read</span>
                </div>
                <div class="modal-article-content">
                    <p>Providing real-time updates—such as dynamic chat boards, notification tickers, or concurrent collaborative editors—requires keeping persistent <strong>WebSocket connections</strong> active. While a single server handles hundreds of connections easily, routing updates across a clustered fleet is a massive engineering challenge.</p>
                    
                    <h3>The Problem: Server Disconnects</h3>
                    <p>When a client opens a connection, they connect to a single node. If user A is on Server 1 and user B is on Server 2, how do we send a message between them? A direct message script would fail because Server 1 doesn't know about user B's active socket.</p>
                    
                    <h3>The Solution: Pub/Sub Broker</h3>
                    <p>To solve this, we can deploy a <strong>Redis Pub/Sub</strong> adapter layer. Any message received on one node is broadcasted to the Redis cluster channel. All other server instances subscribe to the channel and deliver messages down their local sockets:</p>
                    <pre><code>// Connecting Node.js WebSocket to Redis
const Redis = require('ioredis');
const pub = new Redis();
const sub = new Redis();

sub.subscribe('chat-channel');
sub.on('message', (channel, message) => {
  // Broadcast to local connections
  localWSManager.sendToClient(message);
});</code></pre>
                    
                    <p>Using this mechanism, we decouple connections from event broadcasts, creating stateless Web Socket architectures that scale horizontally on Kubernetes instances.</p>
                </div>
            `
        },
        {
            id: 3,
            title: "Designing for Devs: Dark Theme Aesthetics",
            category: "career",
            date: "March 20, 2026",
            readTime: "6 min read",
            excerpt: "Understand the physics of light emission and design choices required to craft accessible, appealing, and low-contrast dark UIs.",
            content: `
                <span class="modal-article-category">Design & Careers</span>
                <h1 class="modal-article-title" id="modal-title">Designing for Devs: Dark Theme Aesthetics</h1>
                <div class="modal-article-meta">
                    <span><i class="fa-regular fa-calendar"></i> March 20, 2026</span>
                    <span><i class="fa-regular fa-clock"></i> 6 min read</span>
                </div>
                <div class="modal-article-content">
                    <p>Developing a gorgeous dark UI is more complex than selecting a black background and throwing white text on top of it. In fact, raw high-contrast color choices cause severe eye strain, cognitive exhaustion, and fuzzy text borders on high-resolution screens.</p>
                    
                    <h3>1. Never Use Pure Black</h3>
                    <p>Pure black (#000000) creates high contrast when paired with light gray or white. High contrast makes elements vibrating and painful to focus on. Instead, use soft, rich off-blacks or deep slates, such as <code>#0b0f19</code> or <code>#0f172a</code>. They emit less glaring blue light.</p>
                    
                    <h3>2. Communicate Elevation with Tint</h3>
                    <p>In light themes, we use dropshadows to represent depth. In dark themes, shadows are invisible. To represent elevations, you must color layers lighter. The closer a layer sits to the user, the lighter it should look:</p>
                    
                    <pre><code>:root {
  --bg-primary: #0b0f19;    /* Furthest layer */
  --bg-secondary: #111827;  /* Mid-level card backdrops */
  --surface-raised: #1f2937;/* Raised buttons & alerts */
}</code></pre>
                    
                    <h3>3. Tone Down Accent Saturations</h3>
                    <p>Vibrant colors look amazing in light interfaces but glow too brightly in dark themes. Tone down color saturation slightly or use smooth gradients to blend accents, giving them a rich neon look without blasting the user's retinas.</p>
                </div>
            `
        }
    ];

    // Project Category Filters
    const projectFilterButtons = document.querySelectorAll('.project-filters .filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    projectFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            projectFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'none';
                    card.offsetHeight;
                    card.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Blog Category Filters
    const blogFilterButtons = document.querySelectorAll('.blog-filters .filter-btn');
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogFilterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            blogFilterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            blogCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    card.style.animation = 'none';
                    card.offsetHeight;
                    card.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Article & Project Modal Triggering
    const blogModal = document.getElementById('blog-modal');
    const modalClose = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-content');
    
    const openArticleModal = (articleId) => {
        const article = blogData.find(item => item.id === parseInt(articleId));
        if (!article) return;
        
        modalContent.innerHTML = article.content;
        blogModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Lock main scroll
        blogModal.focus();
    };

    const openProjectModal = (projectId) => {
        const project = projectData.find(item => item.id === parseInt(projectId));
        if (!project) return;
        
        modalContent.innerHTML = project.content;
        blogModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Lock main scroll
        blogModal.focus();
    };
    
    // Bind Blog buttons
    const readBlogBtns = document.querySelectorAll('.read-blog-btn');
    readBlogBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const articleId = btn.getAttribute('data-id');
            openArticleModal(articleId);
        });
    });

    // Bind Project buttons
    const readProjectBtns = document.querySelectorAll('.read-project-btn');
    readProjectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-id');
            openProjectModal(projectId);
        });
    });
    
    const closeModal = () => {
        blogModal.classList.add('hidden');
        document.body.style.overflow = ''; // Unlock scroll
        modalContent.innerHTML = '';
    };
    
    modalClose.addEventListener('click', closeModal);
    
    // Close modal on background click
    blogModal.addEventListener('click', (e) => {
        if (e.target === blogModal) {
            closeModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !blogModal.classList.contains('hidden')) {
            closeModal();
        }
    });

    /* ==========================================================================
       7. Contact Form Handling & Validation
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.spinner');
    const formFeedback = document.getElementById('form-feedback');
    
    // Helper validation functions
    const validateEmail = (email) => {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };
    
    const checkField = (inputElement, errorElement, checkFn) => {
        const isValid = checkFn(inputElement.value.trim());
        const inputGroup = inputElement.closest('.input-group');
        
        if (!isValid) {
            inputGroup.classList.add('invalid');
        } else {
            inputGroup.classList.remove('invalid');
        }
        return isValid;
    };
    
    // Setup inputs realtime feedback clearing on edit
    const fieldsToValidate = [
        { input: document.getElementById('contact-name'), error: document.getElementById('name-error'), validate: val => val.length > 0 },
        { input: document.getElementById('contact-email'), error: document.getElementById('email-error'), validate: val => validateEmail(val) },
        { input: document.getElementById('contact-subject'), error: document.getElementById('subject-error'), validate: val => val.length > 0 },
        { input: document.getElementById('contact-message'), error: document.getElementById('message-error'), validate: val => val.length >= 10 }
    ];
    
    fieldsToValidate.forEach(field => {
        field.input.addEventListener('input', () => {
            const inputGroup = field.input.closest('.input-group');
            if (inputGroup.classList.contains('invalid')) {
                checkField(field.input, field.error, field.validate);
            }
        });
    });
    
    // Handle form submit interception
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Force validate all fields
        let isFormValid = true;
        fieldsToValidate.forEach(field => {
            const isFieldValid = checkField(field.input, field.error, field.validate);
            if (!isFieldValid) isFormValid = false;
        });
        
        if (!isFormValid) {
            return; // Terminate submission if errors exist
        }
        
        // Show submitting state
        submitBtn.disabled = true;
        btnText.classList.add('hidden');
        btnSpinner.classList.remove('hidden');
        
        // Simulate network API request delay
        setTimeout(() => {
            // Success response representation
            submitBtn.classList.add('hidden');
            formFeedback.classList.remove('hidden');
            
            // Clear all field values
            contactForm.reset();
            
            // Allow resetting state after a few seconds
            setTimeout(() => {
                formFeedback.classList.add('hidden');
                submitBtn.classList.remove('hidden');
                btnText.classList.remove('hidden');
                btnSpinner.classList.add('hidden');
                submitBtn.disabled = false;
            }, 6000);
            
        }, 2000);
    });

    /* ==========================================================================
       8. Footer Current Year & Resume Download triggers
       ========================================================================== */
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    
    const downloadResumeBtn = document.getElementById('download-resume-btn');
    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("This triggers a direct PDF download link of your resumes sheet.\n(Add a real file inside assets/ to replace this message!)");
        });
    }
});
