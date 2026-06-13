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