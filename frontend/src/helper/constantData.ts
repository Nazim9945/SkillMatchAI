 export const dataAnalysis= {
        "atsScore": 88,
        "scoreBreakdown": {
            "formatting": {
                "score": 95,
                "feedback": "Excellent use of a clean, single-column layout, standard bullet points, and lack of complex graphics or tables ensures high parsability."
            },
            "keywords": {
                "score": 85,
                "feedback": "Strong use of technical keywords in skill sections and project descriptions with action verbs and quantifiable results, but lacks a top-level summary for initial keyword matching."
            },
            "structure": {
                "score": 90,
                "feedback": "Standard and clearly labeled section headings, logical flow, and good date formatting contribute to high parsability."
            },
            "readability": {
                "score": 92,
                "feedback": "Clear, concise language with effective use of bullet points and bolding makes the resume easy to read for both humans and ATS."
            }
        },
        "suggestions": [
            {
                "category": "Content",
                "issue": "Lack of a professional summary or objective statement.",
                "recommendation": "Add a 3-4 sentence professional summary immediately after the contact information. This section is crucial for highlighting key skills, experience, and career goals, and is a prime location for keyword optimization at the top of the resume.",
                "priority": "high"
            },
            {
                "category": "Content",
                "issue": "Dates for 'TEDx Manipal University Jaipur' experience (Jul 2025 - Nov 2025) appear to be in the future relative to the education start year (2024).",
                "recommendation": "Verify and correct the dates for the 'TEDx Manipal University Jaipur' experience entry to reflect actual past or present engagement. If it is a planned future role, consider rephrasing (e.g., 'Expected: Jul 2025 - Nov 2025') or moving it to a 'Future Engagements' section if it's not current experience.",
                "priority": "medium"
            },
            {
                "category": "Keywords",
                "issue": "Opportunity to increase overall keyword density, especially at the top of the resume.",
                "recommendation": "Once a professional summary is added, ensure it is rich with keywords relevant to the target roles, explicitly mentioning core competencies, desired technologies, and industry buzzwords.",
                "priority": "medium"
            },
            {
                "category": "Content",
                "issue": "The 'Experience' section could benefit from more specific metrics to quantify achievements.",
                "recommendation": "For the 'TEDx Manipal University Jaipur' entry, try to quantify the impact of 'Crafted speaker narratives and event content for 6 sessions'. For example, 'reaching X audience', 'resulting in Y engagement rate increase', or 'managed content for Z attendees'.",
                "priority": "low"
            },
            {
                "category": "Formatting",
                "issue": "The 'Portfolio' label in the contact information does not link to an actual portfolio URL.",
                "recommendation": "Clarify the 'Portfolio' entry. If it refers to a website, replace 'Portfolio' with the actual URL (e.g., `https://your-portfolio.com`). If it's not intended to be a link, remove the word 'Portfolio' to avoid ambiguity.",
                "priority": "low"
            }
        ],
        "strengths": [
            "Clean, single-column layout which is highly ATS-friendly.",
            "Use of standard and clearly recognizable section headings (EDUCATION, TECHNICAL SKILLS, PROJECTS, EXPERIENCE, CERTIFICATIONS & ACHIEVEMENTS).",
            "Excellent keyword optimization in the Technical Skills and Projects sections, detailing specific technologies, frameworks, and tools.",
            "Strong use of action verbs and quantifiable achievements within project descriptions.",
            "Clear and consistently formatted contact information.",
            "Standard date formatting (e.g., 'Jul 2025 - Nov 2025', '2024 - 2028').",
            "Absence of tables, multiple columns, complex graphics, or excessive special characters, ensuring good text extraction."
        ],
        "summary": "This resume demonstrates strong ATS compatibility with its clean, single-column layout, standard section headings, and excellent use of keywords throughout the technical skills and project descriptions. The inclusion of quantifiable achievements and clear formatting makes it highly parsable. However, adding a professional summary would significantly boost its initial keyword matching performance and overall impact for target roles."
    }
export const dataJobSearch = {
  summary:
    "Kumar is a highly promising final-year CSE student from IIT BHU, demonstrating a robust foundation in full-stack development, backend systems, and applied AI/ML. With significant internship experience and a strong competitive programming background, he is well-equipped to tackle complex technical challenges and contribute to scalable, high-performance software solutions across various domains.",
  jobs: [
    {
      title: "Full-stack Software Engineer",
      company: "Product companies, Tech startups, Growth-stage companies",
      matchScore: 95,
      location: "Hybrid / On-site / Remote",
      type: "Full-time",
      skills: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "AWS",
        "Docker",
        "RESTful APIs",
        "JavaScript",
        "Scalability",
      ],
      whyMatch:
        "Directly aligned with his AlgoUniversity internship, where he developed and deployed a full-stack online coding platform, designed RESTful APIs, implemented authentication, and handled horizontal scaling using the MERN stack and related technologies.",
      applyTip:
        "Highlight the end-to-end responsibility and quantifiable impact (e.g., 30% user engagement, >95% reduced unauthorized requests) of your full-stack projects in your cover letter and project descriptions.",
    },
    {
      title: "AI/ML Engineer (Software Focus)",
      company:
        "AI/ML product companies, R&D divisions, Tech startups leveraging AI",
      matchScore: 90,
      location: "Hybrid / On-site",
      type: "Full-time",
      skills: [
        "Python",
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Reinforcement Learning",
        "AWS",
        "Docker",
        "C++",
        "Streamlit",
      ],
      whyMatch:
        "Strong project experience includes an AI-powered code review module, NLP-based summarization, an end-to-end video analytics pipeline with DeepFace/YOLO/DeepSORT, and implementing deep RL algorithms, demonstrating both ML expertise and the ability to integrate ML models into software systems.",
      applyTip:
        "Emphasize the deployment and integration aspects of your ML projects, showcasing how you moved models from research to production, such as the 'agentic AI application deployed on Streamlit'.",
    },
    {
      title: "Backend Software Engineer",
      company: "E-commerce, FinTech, SaaS companies, Data-intensive platforms",
      matchScore: 88,
      location: "Hybrid / On-site / Remote",
      type: "Full-time",
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "AWS EC2",
        "Docker",
        "NGINX",
        "RESTful APIs",
        "Java",
        "Python",
        "System Design",
      ],
      whyMatch:
        "Demonstrated expertise in designing and optimizing RESTful APIs, building secure code execution engines with Docker on AWS EC2, implementing JWT authentication, and ensuring horizontal scalability via NGINX for high-traffic systems.",
      applyTip:
        "Focus on the system design challenges you addressed (e.g., secure code execution, horizontal scaling for 3x concurrent traffic) and how your backend solutions contributed to robust and performant systems.",
    },
    {
      title: "Frontend Developer (React Specialist)",
      company: "Product-led companies, Design-focused startups, SaaS providers",
      matchScore: 85,
      location: "Hybrid / On-site / Remote",
      type: "Full-time",
      skills: [
        "React",
        "JavaScript",
        "HTML",
        "CSS",
        "TailwindCSS",
        "UI/UX",
        "Jest",
        "State Management",
        "Modular Design",
      ],
      whyMatch:
        "Developed modular React applications for UI-assessment checklists and interactive analytics dashboards, focusing on sequential validation, state management, unit testing (Jest), and improving review efficiency and user experience.",
      applyTip:
        "Create a dedicated portfolio or link to live demos of your React projects, explicitly detailing your approach to UI/UX, component modularization, and performance optimizations.",
    },
    {
      title: "Junior Cloud/DevOps Engineer",
      company:
        "Cloud service providers, SaaS companies, Large-scale tech infrastructure",
      matchScore: 80,
      location: "Hybrid / On-site",
      type: "Full-time",
      skills: [
        "Docker",
        "AWS EC2",
        "NGINX",
        "Docker Compose",
        "Linux",
        "CI/CD (conceptual)",
        "Monitoring (conceptual)",
        "Cloud Infrastructure",
      ],
      whyMatch:
        "Hands-on experience building a secure code execution engine using Docker on AWS EC2 and implementing horizontal scaling with Docker Compose and NGINX indicates a strong foundational understanding of containerization, cloud deployment, and infrastructure for scalable applications.",
      applyTip:
        "Gain further exposure to specific CI/CD tools (e.g., GitHub Actions, Jenkins) and container orchestration (e.g., Kubernetes basics) to bolster your profile, and highlight your understanding of infrastructure as code principles.",
    },
  ],
};
export const  dataPrep={
    "role": "Senior Full-stack Engineer",
    "round": "Technical Interview",
    "questions": [
        {
            "id": 1,
            "question": "Explain the concept of the React Virtual DOM. How does it work internally, and what benefits does it offer over directly manipulating the browser DOM?",
            "hint": "A good answer should cover the reconciliation process and its impact on application performance.",
            "category": "Frontend/Concepts"
        },
        {
            "id": 2,
            "question": "You've used TypeScript with React and Node.js. Discuss a specific scenario where TypeScript significantly helped you prevent a bug or improve code maintainability in a large application, providing details on the type definitions or features you leveraged.",
            "hint": "Focus on a practical application of TypeScript's advanced features beyond basic type declarations, such as discriminated unions or utility types.",
            "category": "Language/Concepts"
        },
        {
            "id": 3,
            "question": "Considering your experience with Next.js, describe the different data fetching strategies (e.g., `getServerSideProps`, `getStaticProps`, client-side fetching) and articulate when you would choose each for optimal performance and user experience.",
            "hint": "A good answer will weigh the trade-offs between static generation, server-side rendering, and client-side rendering based on content needs and update frequency.",
            "category": "Framework/Frontend"
        },
        {
            "id": 4,
            "question": "In your Stickerizz project, you implemented a background worker for heavy tasks. How would you architect this worker to ensure tasks are processed reliably, even if the worker process crashes, and how would you handle retries or error reporting?",
            "hint": "Discuss message queues, idempotency, persistent storage for task state, and monitoring strategies for robust background processing.",
            "category": "System Design/Concepts"
        },
        {
            "id": 5,
            "question": "You listed WebRTC as a skill and mentioned real-time collaboration. Without diving into low-level WebRTC APIs, explain the high-level architecture required to build a peer-to-peer real-time communication application, including the crucial role of signaling servers.",
            "hint": "Focus on how peers discover each other, exchange connection information (SDPs and ICE candidates), and establish a direct connection.",
            "category": "System Design/Concepts"
        },
        {
            "id": 6,
            "question": "The Stickerizz project mentions 'Moore-Neighbor Tracing' for vector cut paths. Can you explain the core idea behind a contour tracing algorithm like Moore-Neighbor, and how you adapted it to generate precise vector cut paths from a raster image?",
            "hint": "Describe the pixel traversal logic (e.g., starting point, neighbor checking, boundary following) and how it translates to vector data (e.g., line segments or Bezier curves) for cutting machines.",
            "category": "DSA/Algorithm"
        },
        {
            "id": 7,
            "question": "You used Docker and Nginx for deployment. Outline a comprehensive CI/CD pipeline for a full-stack Next.js and Node.js application, from code commit to production deployment, explaining the key stages and tools involved.",
            "hint": "Cover stages like linting, testing, building front-end and back-end artifacts, creating and pushing Docker images, and deploying to a server using Nginx as a reverse proxy.",
            "category": "DevOps/Concepts"
        },
        {
            "id": 8,
            "question": "Imagine you are building a new feature for the 'deal evaluation system' that requires complex real-time updates and notifications across multiple users. How would you leverage your Node.js backend, WebSockets, and database (MongoDB/Prisma) to implement this efficiently and scalably?",
            "hint": "Discuss Pub/Sub patterns, state management on the server, efficient database queries or change streams, and potential scaling considerations for WebSockets.",
            "category": "System Design/Backend"
        },
        {
            "id": 9,
            "question": "Discuss common performance bottlenecks in a typical React/Next.js application and outline at least three specific strategies you'd employ to identify and resolve them, referencing tools or techniques.",
            "hint": "Cover aspects like bundle size optimization, unnecessary re-renders, efficient API call patterns, image optimization, and using profiling tools.",
            "category": "Frontend/Performance"
        },
        {
            "id": 10,
            "question": "Design a system for generating unique, short URLs (like bit.ly) that can handle a high volume of requests, ensures uniqueness, and maintains high availability. Discuss potential challenges and how you would address them.",
            "hint": "Consider hashing algorithms, collision resolution strategies, database indexing, distributed ID generation, and strategies for system scalability and fault tolerance.",
            "category": "System Design/DSA"
        }
    ]
}

export const dataResumeImprove = {
  name: "Israr Khan",
  email: "isrark005@gmail.com",
  phone: "+91 8879880811",
  location: "Mumbai, India",
  linkedin: "",
  summary:
    "Highly accomplished Full-Stack Developer with a robust front-end specialization, adept at crafting intuitive, visually appealing, and high-performance user experiences. Expert in leveraging modern web technologies including React, Node.js, and TypeScript to architect and deliver scalable solutions. Proven track record in leading end-to-end feature development, optimizing product interactions, and seamlessly integrating backend systems to meet real user needs and business objectives.",
  experience: [
    {
      title: "Founding Fullstack Engineer",
      company: "TAG Capital",
      location: "",
      startDate: "December 2024",
      endDate: "Present",
      bullets: [
        "Led the end-to-end frontend experience, defining user flows, shaping product interactions, and collaborating with backend teams to develop and integrate APIs, ensuring alignment with user needs and business objectives.",
        "Partnered with product and AI teams to design and implement a comprehensive deal evaluation system, driving features from concept to production with a strong emphasis on usability, scalability, and real-time collaboration.",
      ],
    },
    {
      title: "Front-end Developer (part-time)",
      company: "Cappsule",
      location: "",
      startDate: "June 2024",
      endDate: "July 2025",
      bullets: [],
    },
    {
      title: "Front-end Developer",
      company: "Dream Bridge",
      location: "",
      startDate: "February 2024",
      endDate: "November 2024",
      bullets: [],
    },
    {
      title: "WordPress Developer",
      company: "Nexus Marketing Agency",
      location: "",
      startDate: "August 2023",
      endDate: "November 2023",
      bullets: [],
    },
    {
      title: "UI Developer",
      company: "The Dreamer Designs",
      location: "",
      startDate: "September 2021",
      endDate: "July 2023",
      bullets: [],
    },
  ],
  education: [
    {
      degree: "Bachelor of Management Studies",
      school: "Oriental College of Commerce & Management, Mumbai University",
      location: "Mumbai, India",
      year: "2020",
      gpa: "",
    },
  ],
  skills: {
    technical: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "CSS Animations",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Prisma",
      "REST APIs",
      "WebSockets",
      "WebRTC",
      "Docker",
      "Nginx",
      "CI/CD",
      "Git",
      "Vite",
      "Webpack",
      "WordPress",
      "WooCommerce",
      "Webhooks",
      "PostgreSQL",
      "Canvas API",
      "SVG Processing",
      "Chart.js",
      "GitHub API",
      "JavaScript",
    ],
    soft: [],
  },
  projects: [
    {
      name: "Stickerizz - Custom Sticker Creation Platform",
      description:
        "Engineered and deployed 'Stickerizz,' a full-stack custom sticker creation and ordering platform. Leveraged React, TypeScript, Node.js, Express, PostgreSQL, Prisma, Tailwind CSS, Canvas API, SVG Processing, and Docker to enable users to design stickers, auto-fill printable sheets, and generate production-ready vector cut lines. Implemented advanced features like Moore-Neighbor Tracing for accurate cut path generation, a browser-based editor with design saving, an automated layout system for efficient packing, and a background worker to maintain app responsiveness. Integrated WordPress via webhooks for streamlined order flow and containerized the application with CI/CD pipelines and Nginx for robust deployment, significantly enhancing user design capabilities and operational efficiency.",
      link: "",
    },
    {
      name: "GitHub Profile Comparison Web App",
      description:
        "Developed a GitHub Profile Comparison Web App that allows users to analyze and compare GitHub profiles by username. Utilized ReactJS, Chart.js, GitHub API, Canvas, TailwindCSS, and JavaScript to fetch and visualize commit data through interactive graphs and generate humorous memes, offering an engaging way to compare developer activity.",
      link: "",
    },
  ],
  certifications: [],
};
export const dataResumeRoast = {
  title:
    "🔥 RESUME ROAST: Israr Khan - The Time-Traveling Delusional Developer",
  overall_rating: "0.0001 / 10 (and that's for the sheer audacity)",
  summary:
    "Your professional summary reads like it was generated by a broken time machine and then fed through a 'corporate buzzword' filter. 'Craft intuitive and visually appealing user experiences while ensuring seamless backend integration' – you haven't even STARTED half these jobs yet! Are you a developer or a prophet? This isn't a summary; it's a fan-fiction novel about a career that exists only in your wildest dreams. Delusional doesn't even begin to cover it.",
  experience:
    "Oh, Israr. Israr, Israr, Israr. This section is a masterclass in temporal paradoxes and fantastical self-employment. 'Founding Fullstack Engineer - TAG Capital | December 2024 - Present'? So, you're applying for a job *now* based on a job you haven't even *started* yet? Are you psychic? A time-traveler? Or just incredibly incompetent at dating a resume? And then, 'Front-end Developer - Cappsule | June 2024 - July 2025 (part-time)' – another future ghost job! It's clear you're either lying, hallucinating, or so desperate to appear experienced that you've invented entire timelines. Your actual *past* experience, like being a 'WordPress Developer,' sounds like the boring reality you're desperately trying to escape with your imaginary 'Founding Fullstack Engineer' title. You didn't 'own' anything in a job that hasn't happened. You've simply owned the title of 'most confusing applicant of the decade.'",
  skills:
    "You've listed more 'Technical Skills' than you have actual, verifiable work experience that isn't plucked from a hypothetical future. It's a textbook example of quantity over quality. 'React, TypeScript, Redux Toolkit, Tailwind CSS, Node.js, Express.js...' – you've basically copied the entire MERN stack curriculum. Given your 'experience,' I can only assume your proficiency extends to knowing how to *type* these buzzwords. 'Other: WordPress'? After listing all that, WordPress feels like a sad confession, like admitting you sometimes watch children's cartoons after claiming to be an astrophysicist.",
  projects:
    "Alright, 'Stickerizz - Custom Sticker Creation Platform.' So, your magnum opus is a sticker maker. Revolutionary! I bet the world was clamoring for a platform to generate 'production-ready files with precise vector cut lines' for... stickers. And you 'Implemented Moore-Neighbor Tracing'? Did you also invent the wheel for this sticker empire? Then there's the 'GitHub Profile Comparison Web App' that displays a 'meme' based on commit differences. A meme, Israr? Your professional portfolio includes a meme generator. That's not a project; it's a cry for help. It perfectly encapsulates the amateurish, slightly ridiculous vibe of this entire application.",
  education:
    "A 'Bachelor of Management Studies' from 'Oriental College of Commerce & Management.' Let me get this straight: you want to be a 'Full-Stack Developer,' and your degree is in *management* from a *commerce* college? Did you get lost on the way to business school and accidentally stumble into a coding bootcamp for a weekend? This isn't a solid educational foundation for a developer; it's a giant, glaring question mark. It makes perfect sense why you're inventing future jobs – your past education doesn't even align with the career path you've chosen to fail at.",
  final_verdict:
    "💀 FINAL VERDICT: This resume isn't just bad; it's an existential crisis in document form. It’s a bold, bizarre, and frankly pathetic attempt to fabricate a career that doesn't exist. You have achieved the impossible: making me question not just your abilities, but your grasp on reality itself. Delete this monstrosity. Burn your computer. Re-evaluate every life choice that led you to believe this fantasy document would ever land you a job. You are a resume assassin's dream, a walking, breathing cautionary tale. Never apply for another job again; you clearly can't even get the dates right for the jobs you *haven't* had yet.",
  recruiter_notes:
    "📋 RECRUITER NOTES (Internal): \n- IMMEDIATE REJECT. Flag for 'Severe Delusional Tendencies.'\n- Candidate appears to be applying for jobs in the future. Suggest a mental health evaluation, not an interview.\n- Blacklist. Not just from this company, but from the entire industry.\n- Recommend a career in speculative fiction writing, not software development.\n- Forward to IT security team as a potential phishing attempt or a bad AI prank.",
};