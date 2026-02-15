export const navLinks = [
    { id: 'home', title: 'Home' },
    { id: 'about', title: 'About' },
    { id: 'projects', title: 'Projects' },
    { id: 'upcoming', title: 'Upcoming Projects' },
    { id: 'contact', title: 'Contact' },
];

export const skills = [
    { name: 'React.js', category: 'frontend', color: '#61DAFB' },
    { name: 'Next.js', category: 'frontend', color: '#000000' },
    { name: 'Node.js', category: 'backend', color: '#339933' },
    { name: 'MongoDB', category: 'database', color: '#47A248' },
    { name: 'SQL', category: 'database', color: '#4479A1' },
    { name: 'PostgreSQL', category: 'database', color: '#336791' },
    { name: 'Redis', category: 'database', color: '#DC382D' },
    { name: 'Docker', category: 'devops', color: '#2496ED' },
    { name: 'AWS', category: 'cloud', color: '#FF9900' },
    { name: 'Nginx', category: 'devops', color: '#009639' },
    { name: 'PM2', category: 'devops', color: '#2B037A' },
    { name: 'S3', category: 'cloud', color: '#569A31' },
    { name: 'EC2', category: 'cloud', color: '#FF9900' },
    { name: 'Amplify', category: 'cloud', color: '#FF9900' },
    { name: 'IAM', category: 'cloud', color: '#DD344C' },
    { name: 'Python', category: 'language', color: '#3776AB' },
    { name: 'TensorFlow', category: 'ml', color: '#FF6F00' },
    { name: 'Pandas', category: 'ml', color: '#150458' },
    { name: 'NumPy', category: 'ml', color: '#013243' },
    { name: 'Matplotlib', category: 'ml', color: '#11557C' },
    { name: 'Django', category: 'backend', color: '#092E20' },
    { name: 'Material UI', category: 'frontend', color: '#007FFF' },
    { name: 'Daisy UI', category: 'frontend', color: '#5A0EF8' },
    { name: 'Redux', category: 'frontend', color: '#764ABC' },
    { name: 'Redux Toolkit', category: 'frontend', color: '#764ABC' },
    { name: 'Express.js', category: 'backend', color: '#000000' },
    { name: 'Kafka', category: 'backend', color: '#231F20' },
    { name: 'Jira', category: 'tools', color: '#0052CC' },
    { name: 'Git', category: 'tools', color: '#F05032' },
    { name: 'GitHub', category: 'tools', color: '#181717' },
    { name: 'Git Bash', category: 'tools', color: '#F05032' },
    { name: 'Linux', category: 'os', color: '#FCC624' },
];

export const contactInfo = {
    phones: ['7410155369', '7448108940'],
    emails: ['kartikgame22code@gmail.com', 'kartikgame007pass@gmail.com'],
    linkedin: 'https://www.linkedin.com/in/kartik-game-b13459256/',
    github: ['https://github.com/kartikgame369', 'https://github.com/beastcoder369'],
    instagram: 'https://www.instagram.com/kartik',
};

export const experiences = [
    {
        title: 'MERN Stack Developer Intern',
        company: 'Cluster Computing',
        duration: 'Dec 2025 – Present',
        location: 'Nagpur, Maharashtra, India',
        responsibilities: [
            'Working on full-stack application development using React.js and Node.js',
            'Developing and integrating REST APIs and handling backend logic using Express.js',
            'Gaining hands-on experience with AWS services such as EC2, S3, and Amplify for deployment and hosting',
            'Collaborating with the team to debug issues and improve application performance',
        ],
    },
    {
        title: 'Data Analyst Intern',
        company: 'Softtronix Software Services Pvt. Ltd.',
        duration: '28 May 2025 – 29 June 2025',
        location: 'Nagpur, Maharashtra, India',
        responsibilities: [
            'Extracted and analyzed data from relational databases using SQL to support decision-making',
            'Performed data cleaning and analysis using Python (NumPy, Pandas)',
        ],
    },
    {
        title: 'Automation Engineer',
        company: 'Astha Tech Automation Pvt. Ltd.',
        duration: 'June 2023 – April 2024 (Approx. 800 Hours)',
        location: 'India',
        responsibilities: [
            'Converted a manual CNC machine into a fully automated system using LinuxCNC',
            'Gained hands-on experience in G-code and M-code programming, axis planning, and CNC machine workflow',
            'Designed and built a custom control panel including stepper motor drivers, power supply units, I/O cards, and MCBs',
            'Performed machine testing, alignment, and troubleshooting',
            'Utilized the CNC machine to manufacture chess pieces as a functional production project',
        ],
    },
];

export const projects = [
    {
        title: 'Netflix-Style Streaming Platform',
        description: 'Built a Netflix-style MERN stack application with JWT authentication and MongoDB aggregation pipelines. Integrated TMDB API and implemented AI-powered search using ChatGPT API. Deployed on AWS with CI/CD.',
        technologies: ['React.js', 'Redux', 'Node.js', 'MongoDB', 'MySQL', 'TMDB API', 'ChatGPT API', 'AWS'],
        github: ['https://github.com/beastcoder369', 'https://github.com/kartikgame369'],
        demo: null,
    },
    {
        title: 'Developer Hub',
        description: 'Built a developer networking platform with authentication and feeds. Designed scalable RESTful APIs and implemented connection request workflows. Deployed on AWS EC2 using Nginx and PM2.',
        technologies: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'AWS EC2', 'Nginx', 'PM2'],
        github: ['https://github.com/beastcoder369', 'https://github.com/kartikgame369'],
        demo: 'http://51.21.224.117',
    },
    {
        title: 'YouTube Backend Clone',
        description: 'Developed a complete backend clone of YouTube using Node.js and Express.js. Implemented data modeling, aggregation pipelines, user authentication, and Cloudinary integration for media storage.',
        technologies: ['Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT'],
        github: ['https://github.com/kartikgame369/Backend_Youtube', 'https://github.com/beastcoder369'],
        demo: null,
    },
    {
        title: 'Solar Panel Fault Detection',
        description: 'Developed a drone-based fault detection system using thermal imaging. Implemented YOLO detection models and integrated Mission Planner for flight control.',
        technologies: ['Python', 'TensorFlow', 'YOLO', 'Mission Planner', 'Drone Tech'],
        github: ['https://github.com/beastcoder369', 'https://github.com/kartikgame369'],
        demo: null,
    },
    {
        title: 'HR Analytics Dashboard',
        description: 'Cleaned and processed employee datasets using Pandas and NumPy. Built an interactive Power BI dashboard showing attrition rate, salary analysis, and job-role insights.',
        technologies: ['Python', 'Pandas', 'NumPy', 'Power BI', 'Excel'],
        github: ['https://github.com/beastcoder369', 'https://github.com/kartikgame369'],
        demo: null,
    },
    {
        title: 'CNC Machine Automation',
        description: 'Converted a manual CNC machine into a fully automated system using LinuxCNC. Designed custom control panel and manufactured chess pieces.',
        technologies: ['LinuxCNC', 'G-code', 'M-code', 'Embedded Systems'],
        github: ['https://github.com/beastcoder369', 'https://github.com/kartikgame369'],
        demo: null,
    },
];

export const upcomingProjects = [
    {
        title: 'AI-Powered Portfolio Assistant',
        description: 'An AI chatbot that can answer questions about my experience and projects',
        technologies: ['OpenAI', 'React', 'Node.js'],
        status: 'Planning',
    },
    {
        title: 'Real-time Collaboration Tool',
        description: 'A collaborative workspace with real-time editing capabilities',
        technologies: ['WebRTC', 'Socket.io', 'React', 'MongoDB'],
        status: 'In Development',
    },
];

export const story = {
    intro: "Hi! I'm Kartik, a passionate full-stack developer.",
    journey: [
        {
            phase: 'The Beginning',
            content: 'My coding journey began in 10th grade when I discovered my passion for programming. The ability to create solutions through code fascinated me, and I knew this was the path I wanted to pursue.',
        },
        {
            phase: 'Engineering & First Steps',
            content: 'After getting admission in engineering, I was eager to gain real-world experience. This led me to join Astha Tech Automation Pvt. Ltd. in June 2023.',
        },
        {
            phase: 'Automation Engineer Era',
            content: 'At Astha Tech, I spent approximately 800 hours working on industrial automation. I converted a manual CNC machine into a fully automated system using LinuxCNC, learned G-code and M-code programming, and even manufactured chess pieces on the machine I helped automate. I also built a checkweigher machine from scratch, diving deep into embedded systems and Arduino programming.',
        },
        {
            phase: 'Data Analytics Journey',
            content: 'In May 2025, I joined Softtronix Software Services as a Data Analyst Intern. Here, I honed my skills in SQL, extracting and analyzing data from relational databases. I also strengthened my Python skills, particularly with NumPy and Pandas for data cleaning and analysis.',
        },
        {
            phase: 'Current Chapter',
            content: 'Currently, I\'m working as a MERN Stack Developer Intern at Cluster Computing. I\'m building full-stack applications with React.js and Node.js, developing REST APIs with Express.js, and gaining hands-on experience with AWS services like EC2, S3, and Amplify. Every day brings new challenges and opportunities to grow.',
        },
    ],
};
