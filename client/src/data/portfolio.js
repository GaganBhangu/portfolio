export const personalInfo = {
  name: 'Gagandeep Kaur',
  title: 'Senior Software Developer',
  tagline: '6+ years building scalable enterprise web applications across Real Estate, Healthcare & SaaS domains.',
  email: 'gaganbhangu994@gmail.com',
  phone: '+91 98169-27768',
  location: 'Mohali, Punjab, India',
  linkedin: 'https://www.linkedin.com/in/gagan-bhangu-72237712b',
  summary: `Senior Software Developer with 6+ years of proven expertise in architecting and scaling enterprise-level web applications across Real Estate, Healthcare, and SaaS domains. Specialized in leading large-scale system migrations from legacy PHP/CodeIgniter monoliths to modern Node.js, achieving 40% API performance improvements. Proficient in full-stack development, AI integration, HIPAA-compliant healthcare systems, and PropTech platforms. Strong track record in designing RESTful APIs, optimizing database performance, and establishing engineering best practices that elevate team performance and code quality standards.`,
};

export const stats = [
  { value: '6+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Delivered' },
  { value: '40%', label: 'API Performance Gain' },
  { value: '3', label: 'Industry Domains' },
];

export const skills = [
  {
    category: 'Backend Development',
    icon: '⚙️',
    items: ['Node.js', 'NestJS', 'Express.js', 'PHP', 'CodeIgniter', 'REST API Architecture', 'API Gateway Design', 'Microservices Architecture'],
  },
  {
    category: 'Frontend Technologies',
    icon: '🎨',
    items: ['React.js', 'JavaScript (ES6+)', 'TypeScript', 'Bootstrap', 'HTML5', 'CSS'],
  },
  {
    category: 'Database & Data Management',
    icon: '🗄️',
    items: ['MongoDB (NoSQL)', 'MySQL', 'PostgreSQL', 'Database Optimization', 'Query Optimization', 'Migration Scripts'],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    items: ['AWS (EC2, S3, RDS)', 'Docker', 'Containerization', 'Linux Server Management'],
  },
  {
    category: 'Specialized Expertise',
    icon: '🔬',
    items: ['AI Integration (OpenAI API)', 'HIPAA Compliance', 'Real Estate Valuation Analytics', 'Healthcare Systems', 'PropTech Platforms', 'E-commerce Solutions'],
  },
  {
    category: 'Methodologies & Tools',
    icon: '🛠️',
    items: ['Agile/Scrum', 'JIRA', 'Git', 'Unit Testing (Jest)', 'Integration Testing', 'Code Review', 'Clean Architecture', 'SOLID Principles'],
  },
];

export const experience = [
  {
    role: 'Senior Software Developer',
    company: 'Ditstek Innovation Ltd.',
    period: 'April 2021 – Present',
    location: 'Mohali, India',
    projects: [
      {
        name: 'Harken CRE – Commercial Real Estate Platform',
        points: [
          'Owned end-to-end development of core platform architecture; designed and implemented full-stack PHP (CodeIgniter) application to automate Broker Opinion of Value (BOV) reports and valuation analytics.',
          'Led strategic migration from legacy PHP monolith to modern Node.js/Express backend; achieved 40% improvement in API response times and reduced server load by 35%.',
          'Integrated automated Sales/Lease comps database into Harken MLS, enabling real-time valuation analytics for 500+ active brokers.',
          'Implemented database query optimization reducing average query execution time by 50%; migrated from MySQL to PostgreSQL for improved concurrent user handling.',
        ],
      },
      {
        name: 'Happy Whole Human (HWH) – AI-Augmented Coaching Platform',
        points: [
          'Designed and implemented scalable backend services using Node.js and NestJS for an AI-augmented Human Systems Architecture platform at enterprise scale.',
          'Developed RESTful APIs and microservices consumed by HWH web app (React.js) and AI Coaching Copilot; delivered personalized insights to 1,000+ users.',
          'Integrated OpenAI API for NLP and AI-generated coaching recommendations with optimized prompt engineering strategies.',
        ],
      },
      {
        name: 'Remote Patient Monitoring (RPM) – HIPAA-Compliant Healthcare System',
        points: [
          'Led roadmap development and release planning for core backend services using Node.js and NestJS; delivered secure, HIPAA-compliant APIs for continuous patient health data collection.',
          'Coordinated cross-functional collaboration to ship microservices architecture powering AI-augmented coaching and real-time organizational health dashboards.',
          'Established comprehensive engineering best practices: clean architecture principles, automated code reviews, unit testing (Jest), and SOLID design patterns.',
        ],
      },
    ],
  },
  {
    role: 'Software Developer',
    company: 'Indian Mesh Technologies',
    period: 'April 2019 – March 2021',
    location: 'India',
    projects: [
      {
        name: 'Enterprise Resource Planning (ERP)',
        points: [
          'Developed centralized end-to-end portal using CodeIgniter and MySQL; streamlined internal business processes and reduced operational costs by 25%.',
        ],
      },
      {
        name: 'Automotive E-commerce Portal',
        points: [
          'Designed and implemented car buying/selling platform featuring online bidding, real-time inventory tracking, and buy-now functionality; handled 5,000+ concurrent users.',
        ],
      },
      {
        name: 'Travel & Logistics',
        points: [
          'Built bus booking system with integrated seat selection interface, real-time availability tracking, and payment gateway integration using CodeIgniter.',
        ],
      },
      {
        name: 'Hospital Management System',
        points: [
          'Engineered healthcare system reducing administrative process costs by 30%; streamlined management of medical records, billing, and patient-doctor scheduling.',
        ],
      },
    ],
  },
];

export const projects = [
  {
    name: 'epdeals.com – PropTech Platform',
    type: 'Real Estate Marketplace',
    stack: ['Node.js', 'NestJS', 'MongoDB', 'React.js'],
    points: [
      'Architected comprehensive PropTech platform similar to 99acres.com enabling property listing, discovery, and advanced filtering/search capabilities.',
      'Implemented multi-user RBAC supporting Individual Sellers/Buyers, Brokers (with advanced analytics), and Builder-Promoters (with project management tools).',
      'Designed microservices architecture using NestJS; optimized MongoDB queries to handle 50,000+ property listings with sub-100ms response times.',
      'Developed React.js frontend with map-based property visualization, advanced filters, saved wishlist, and real-time buyer-seller chat.',
    ],
  },
  {
    name: 'Nihal Healthcare ERP',
    type: 'Manufacturing & Healthcare Management System',
    stack: ['Node.js', 'React.js', 'MySQL'],
    points: [
      'Engineered comprehensive ERP for a syringe manufacturing company covering production planning, inventory tracking, quality control, and distribution logistics.',
      'Designed backend APIs using Node.js/MySQL for real-time inventory management, batch tracking, and manufacturing order management with barcode scanning.',
      'Developed React.js dashboard for production monitoring, KPI tracking, and analytical reporting with role-based access control.',
      'Improved operational efficiency by 40%; reduced manual data entry from 20+ hours/week to under 2 hours/week through automated workflow management.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Technology (BTech)',
    field: 'Computer Science & Engineering',
    institution: 'Eternal University, Himachal Pradesh',
    year: '2016',
    grade: 'First Division (Distinction)',
  },
  {
    degree: 'Diploma in Computer Science',
    field: 'Computer Science',
    institution: 'Government Polytechnical College, Patiala',
    year: '2013',
    grade: 'First Division (Distinction)',
  },
];

export const domainExpertise = [
  {
    domain: 'Real Estate & PropTech',
    items: ['Commercial Real Estate Valuation', 'Broker CRM', 'Property Analytics', 'MLS Integration', 'Market Comps Database'],
  },
  {
    domain: 'Healthcare',
    items: ['Remote Patient Monitoring (RPM)', 'HIPAA Compliance', 'Healthcare Analytics', 'Hospital Management Systems', 'Patient Data Security'],
  },
  {
    domain: 'Manufacturing & Operations',
    items: ['ERP Systems', 'Inventory Management', 'Production Planning', 'Quality Control', 'Supply Chain Management'],
  },
  {
    domain: 'E-commerce & Logistics',
    items: ['Multi-vendor Marketplaces', 'Payment Integration', 'Real-time Booking Systems', 'Bidding Mechanisms'],
  },
];

export const softSkills = [
  'Strategic Planning',
  'Client Handling (International)',
  'Cross-functional Team Leadership',
  'Agile/Scrum Leadership',
  'Technical Mentoring',
  'Problem-Solving',
  'System Design Thinking',
  'Project Management',
];

export const languages = [
  { lang: 'English', level: 'Professional' },
  { lang: 'Hindi', level: 'Fluent' },
  { lang: 'Punjabi', level: 'Fluent' },
];
