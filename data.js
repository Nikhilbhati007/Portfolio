/**
 * Portfolio Configuration & Verified Data
 * --------------------------------------------------------------------------
 * Centralizes external profile handles, contact endpoint configuration,
 * verified projects, and blog posts so updates do not require editing markup.
 */

window.PORTFOLIO_CONFIG = {
    email: 'nikhilbhati1827ai@gmail.com',
    codingProfiles: {
        githubUsername: 'Nikhilbhati007',
        githubUrl: 'https://github.com/Nikhilbhati007',
        leetcodeUsername: 'NBhati007',
        leetcodeUrl: 'https://leetcode.com/u/NBhati007/',
        codechefHandle: 'iamnikhil_1827',
        codechefUrl: 'https://www.codechef.com/users/iamnikhil_1827',
        cacheTtlMs: 30 * 60 * 1000 // 30 minutes
    },
    contact: {
        // Optional: add a Formspree / Web3Forms endpoint URL to enable direct POST submission.
        // Leave empty to use the validated mailto: fallback without fake submission status.
        formEndpoint: ''
    }
};

window.PORTFOLIO_DATA = {
    featuredProjects: [
        {
            id: 'satquery-ai',
            title: 'SatQuery AI',
            subtitle: 'Grounded Vision-Language Assistant for Remote Sensing',
            context: 'SIH 2026 · ISRO (PS-26167)',
            icon: 'fa-solid fa-satellite',
            toneClass: 'banner-tone-1',
            categories: ['ai-ml', 'backend', 'research'],
            categoryLabels: ['AI / ML', 'Backend / APIs', 'Research'],
            shortDescription: 'Interactive multimodal remote sensing assistant answering natural-language queries over satellite imagery.',
            problem: 'Prevents LLM hallucinations on quantitative geospatial tasks by delegating area, distance, and object counts to deterministic CV/GIS algorithms.',
            features: [
                'Developed satellite-image processing components for Sentinel-2 / GeoTIFF imagery using Rasterio, GDAL, and OpenCV.',
                'Modular multi-stage pipeline: query planner, task router (VQA, detection, segmentation, Siamese U-Net change detection), spatial grounding, and source-imagery verification.',
                'FastAPI geospatial engine with SQLAlchemy models, PostGIS integration, and Docker Compose setup.'
            ],
            techStack: ['Python', 'FastAPI', 'PyTorch', 'TensorFlow', 'OpenCV', 'Rasterio', 'GDAL'],
            repoUrl: 'https://github.com/Nikhilbhati007/SATQUERY_AI',
            liveUrl: null
        },
        {
            id: 'automatax',
            title: 'AutomataX',
            subtitle: 'Automata Learning & Visualization Framework',
            context: 'TOC + ML Framework',
            icon: 'fa-solid fa-diagram-project',
            toneClass: 'banner-tone-2',
            categories: ['ai-ml', 'backend', 'research'],
            categoryLabels: ['AI / ML', 'Backend / APIs', 'Research'],
            shortDescription: 'Full-stack automata learning and visualization platform supporting DFA/NFA/ε-NFA engines, inference algorithms, and equivalence checking.',
            problem: 'Makes formal automata theory and grammatical inference interactive and testable with real-time graph visualization and automated benchmarking.',
            features: [
                'Built DFA/NFA/ε-NFA engines with subset construction, Hopcroft minimization, equivalence checking, and counterexample generation.',
                'Implemented RPNI, EDSM, and Angluin L* learning algorithms alongside CART / K-Means experiments.',
                'Built interactive graph visualizations (Cytoscape.js, Chart.js, Tailwind CSS) over a FastAPI + Pydantic backend with 95+ passing pytest tests.'
            ],
            techStack: ['Python', 'FastAPI', 'Pydantic', 'Cytoscape.js', 'Tailwind CSS', 'Pytest'],
            repoUrl: 'https://github.com/Nikhilbhati007/AutomataX',
            liveUrl: null
        },
        {
            id: 'ghar-ke-daam',
            title: 'Ghar ka Daam',
            subtitle: 'Indian Property Valuation with Calibrated Uncertainty',
            context: 'ML · Flask · CI/CD',
            icon: 'fa-solid fa-house-chimney',
            toneClass: 'banner-tone-3',
            categories: ['ai-ml', 'backend'],
            categoryLabels: ['AI / ML', 'Backend / APIs'],
            shortDescription: 'Real-estate valuation engine predicting Indian housing prices across 81 cities with conformal uncertainty intervals.',
            problem: 'Replaces brittle point predictions in Indian property pricing with hierarchical modeling and statistically calibrated prediction intervals.',
            features: [
                'Cleaned 187k scraped property listings to 35k and trained a hierarchical State / City / Area LightGBM model (R² 0.84 vs. 0.79 city-only baseline).',
                'Applied conformal quantile regression to deliver 80% prediction intervals achieving 80.5% empirical test coverage.',
                'Served through a Flask REST API with pytest tests, Dockerfile, GitHub Actions CI, and Render deployment configuration.'
            ],
            techStack: ['Python', 'LightGBM', 'Flask', 'Pandas', 'Docker', 'GitHub Actions'],
            repoUrl: 'https://github.com/Nikhilbhati007/Ghar-ke-Daam',
            liveUrl: null
        },
        {
            id: 'city-aqi',
            title: 'City AQI (Urban AQI Intelligence)',
            subtitle: 'AI-Powered Smart City Air Quality Platform',
            context: 'ET AI Hackathon 2026',
            icon: 'fa-solid fa-wind',
            toneClass: 'banner-tone-4',
            categories: ['ai-ml', 'web', 'backend'],
            categoryLabels: ['AI / ML', 'Web Dev', 'Backend / APIs'],
            shortDescription: 'Full-stack air quality monitoring and ML intelligence platform transforming CPCB/OpenAQ station data into urban insights.',
            problem: 'Converts fragmented station air-quality readings into multi-horizon forecasts, pollution source attribution, and actionable city interventions.',
            features: [
                'Multi-horizon ML forecasting combined with unsupervised pollution source clustering and anomaly detection.',
                'Enforcement priority scoring to help urban teams triage high-severity zones.',
                'Role-based Citizen and Admin web portals built with MERN stack and Python ML services.'
            ],
            techStack: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Python ML'],
            repoUrl: 'https://github.com/Nikhilbhati007/City_AQI',
            liveUrl: null
        },
        {
            id: 'later-lane',
            title: 'Later-Lane',
            subtitle: 'Calm Digital Wellness & Focus PWA',
            context: 'Web App · PWA',
            icon: 'fa-solid fa-leaf',
            toneClass: 'banner-tone-5',
            categories: ['web'],
            categoryLabels: ['Web Development'],
            shortDescription: 'A calm focus application that parks distracting phone-checking urges instead of relying on guilt or streak counters.',
            problem: 'Counters impulsive phone checks by acknowledging and deferring urges with context-aware micro-strategies rather than harsh app blockers.',
            features: [
                'Single-intent focus timer with a calm breathing ring and one-tap "Park this urge" capture.',
                'Stuck Signal engine identifying root triggers (Confusing, Bored, Tired, Anxious, Habit) and suggesting micro-resets.',
                'Break-time urge expiry review, attention pattern insights, offline Service Worker caching, and Supabase sync.'
            ],
            techStack: ['JavaScript', 'HTML5', 'CSS3', 'PWA', 'Supabase', 'Vercel'],
            repoUrl: 'https://github.com/Nikhilbhati007/Later-Lane',
            liveUrl: 'https://later-lane.vercel.app'
        },
        {
            id: 'yca-pace',
            title: 'YCA PACE',
            subtitle: 'Cricket Academy Management Platform',
            context: 'Full-Stack · Production',
            icon: 'fa-solid fa-trophy',
            toneClass: 'banner-tone-6',
            categories: ['web', 'backend'],
            categoryLabels: ['Web Dev', 'Backend / APIs'],
            shortDescription: 'Full-stack academy management platform for Yadav Cricket Academy & Pace Foundation (Nagpur) with four role-based portals.',
            problem: 'Digitizes admissions, batch scheduling, player performance tracking, and fee reminders for coaches, parents, and administrators.',
            features: [
                'Four role-scoped portals: Public Admissions, Admin, Coach, and Parent dashboards.',
                'Fast-bowling biomechanics showcase, trial booking workflow, and WhatsApp fee reminder integration.',
                'Designed a 9-table PostgreSQL schema on Supabase protected by Row-Level Security (RLS) policies.'
            ],
            techStack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Supabase'],
            repoUrl: 'https://github.com/Nikhilbhati007/YCA',
            liveUrl: 'https://yca-two.vercel.app'
        },
        {
            id: 'kane-ai',
            title: 'Kane AI',
            subtitle: 'Voice & Text Controlled Windows Desktop AI Agent',
            context: 'AI Agent · Gemini · Desktop OS',
            icon: 'fa-solid fa-robot',
            toneClass: 'banner-tone-1',
            categories: ['ai-ml', 'backend'],
            categoryLabels: ['AI / ML', 'Backend / APIs'],
            shortDescription: 'Voice- and text-controlled personal desktop AI agent using Google Gemini tool calling to operate files, apps, web search, and Windows workflows.',
            problem: 'Bridges natural-language commands and local OS execution with tiered permission checks and a kill switch rather than unrestricted shell access.',
            features: [
                'Separates LLM reasoning (Google Gemini tool-calling) from local Python execution across file management, app launching, web search (DuckDuckGo), and UI automation (PyAutoGUI).',
                'Passive wake-word and hotkey voice listener (SpeechRecognition, pynput) paired with Edge TTS / pyttsx3 speech output.',
                'Desktop WebView HUD (PyWebView) exposing live system telemetry (psutil), kill-switch controls, and tiered confirmation prompts for high-impact actions.'
            ],
            techStack: ['Python', 'Google Gemini', 'PyWebView', 'SpeechRecognition', 'Edge TTS', 'PyAutoGUI', 'Docker'],
            repoUrl: 'https://github.com/Nikhilbhati007/KANE-AI',
            liveUrl: null
        }
    ],

    additionalProjects: [
        {
            id: 'sarathi',
            title: 'SARATHI (I2TM Project)',
            tag: 'AI / CV · FastAPI · React',
            description: 'Adaptive traffic signal intelligence system featuring YOLOv8 vehicle detection, junction density scoring, triage engine, and ambulance green-corridor routing.',
            techStack: ['Python', 'FastAPI', 'React', 'YOLOv8', 'OpenCV'],
            repoUrl: 'https://github.com/Nikhilbhati007/I2TM-Project'
        },
        {
            id: 'cryopath',
            title: 'CryoPath',
            tag: 'Bharatiya Antariksh Hackathon 2026',
            description: 'Five-stage subsurface lunar ice detection pipeline on Chandrayaan-2 data: ML ice-probability classification, landing-site ranking, hazard-aware A* rover path planning, and mission dashboard.',
            techStack: ['Python', 'Machine Learning', 'A* Search', 'Chandrayaan-2 Data'],
            repoUrl: null
        },
        {
            id: 'moodify',
            title: 'Moodify',
            tag: 'Android · Kotlin · ML Kit',
            description: 'Personalized mood-based music companion that scans facial expressions via Android CameraX and Google ML Kit to curate matching playlists.',
            techStack: ['Kotlin', 'Android', 'CameraX', 'Google ML Kit'],
            repoUrl: 'https://github.com/Nikhilbhati007/Moodify'
        },
        {
            id: 'nagarvaani',
            title: 'NagarVaani',
            tag: 'ML · React · National Prototype',
            description: 'ML-based welfare scheme-eligibility matching and five-year funding-demand forecasting with a React + Tailwind web workflow and employee document-access portal.',
            techStack: ['Python', 'React', 'Tailwind CSS', 'Scikit-learn', 'TensorFlow', 'PyTorch'],
            repoUrl: 'https://github.com/Nikhilbhati007/NagarVaani_Web'
        }
    ],

    // Leave empty until real authored articles are added; renders a clean empty state.
    blogs: []
};
