import { Project, SkillGroup } from './types';

export const PROJECTS: Project[] = [
    {
    id: 'UPI WITHOUT INTERNET',
    title: 'UPI Without Internet - Offline Digital Payment System',
    problem:
        'Digital payment systems usually depend on a stable internet connection, making transactions difficult in rural areas or locations with poor network connectivity. A simple and accessible solution was needed to demonstrate how digital payments could work in low or no-internet scenarios.',

    solution:
        'Developed a Java Spring Boot-based application that demonstrates the concept of performing UPI-related transactions without relying on continuous internet connectivity. The system provides a structured payment workflow with backend processing and database integration, focusing on making digital payment services more accessible in low-connectivity environments.',

    impact:
        'Built a full-stack digital payment prototype using Java and Spring Boot, demonstrating backend development, transaction management, database integration, and web application development while exploring solutions for improving digital payment accessibility in areas with limited internet connectivity.',

    tech: [
        'Java',
        'Spring Boot',
        'Spring MVC',
        'Spring Data JPA',
        'Hibernate',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'Maven'
    ],

    lessons:
        'Building a payment-oriented application provided practical experience with Spring Boot architecture, backend development, database integration, and transaction workflows. It also highlighted the importance of security, reliability, validation, and accessibility when designing financial technology applications.',

    imageUrl:
        '/UPI.png',

    githubUrl:
        'https://github.com/yashpatel-it/UPI_WITHOUT_INTERNET',
},
    {
    id: 'passport-photo-pro',
    title: 'Passport Photo Pro - AI-Powered Passport Photo Generator',
    problem:
        'Creating print-ready passport photo sheets manually requires repetitive cropping, background editing, image enhancement, and precise page arrangement, making the process time-consuming and difficult for multiple photos.',

    solution:
        'Developed a full-stack web application that allows users to upload multiple photos, crop them to passport dimensions, set individual copy counts, remove backgrounds using the remove.bg API, enhance images with Cloudinary AI, and automatically generate multi-page A4 PDF sheets optimized for printing at 300 DPI.',

    impact:
        'Built an automated image-processing workflow that simplifies passport photo preparation from upload to print-ready PDF generation, while gaining practical experience with third-party AI APIs, server-side image processing, dynamic PDF generation, and full-stack application development.',

    tech: [
        'Python',
        'Flask',
        'HTML',
        'Tailwind CSS',
        'JavaScript',
        'Pillow',
        'Cropper.js',
        'remove.bg API',
        'Cloudinary AI',
        'EmailJS',
        'Particles.js'
    ],

    lessons:
        'Building an image-processing application showed the importance of handling image dimensions, aspect ratios, API failures, file processing, and print-quality output. It also provided experience integrating multiple external services into a single automated workflow.',

    imageUrl:
        '/PassportPhoto.png',

    githubUrl:
        'https://github.com/yashpatel-it/quick-photos',
},
   {
    id: 'petlover',
    title: 'PetLover - Pet Care and Service Management Website',
    problem:
        'Pet owners often need to access different pet care services, insurance information, donations, bookings, and other resources across multiple platforms, making pet care management less convenient.',

    solution:
        'Developed a responsive PHP-based pet care website that brings pet-related services into a single platform. The system allows users to explore pet services, make bookings, access pet insurance and donation features, browse image galleries, and contact service providers through an integrated web interface.',

    impact:
        'Created a centralized and user-friendly platform for pet owners while gaining practical experience in PHP web development, reusable component design, responsive interfaces, form handling, and building a complete multi-page web application.',

    tech: [
        'PHP',
        'HTML',
        'CSS',
        'JavaScript',
        'Bootstrap',
        'MySQL'
    ],

    lessons:
        'Building a complete pet care platform demonstrated the importance of organizing reusable PHP components, designing responsive user interfaces, managing user interactions, and structuring features around real-world user needs.',

    imageUrl: '/petLover.jpg',

    githubUrl: 'https://github.com/yashpatel-it/petlover-website',
},
{
    id: 'rag-assistant',
    title: 'RAG-Based Document Question Answering System',

    problem:
        'Finding specific answers inside large collections of documents is slow, and general-purpose language models often give vague or inaccurate responses because they lack access to the relevant source material.',

    solution:
        'Developed a Retrieval-Augmented Generation (RAG) application that ingests documents, splits them into chunks, converts them into vector embeddings, and stores them in a vector database. For each user question, the system retrieves the most relevant chunks and passes them to a large language model, which generates an answer grounded in the source documents, with references to where the information came from.',

    impact:
        'Built an end-to-end pipeline covering document ingestion, embedding generation, semantic search, and answer generation, with practical experience in prompt design, retrieval quality tuning, and evaluating LLM output against source content.',

    tech: [
        'Python',
        'LangChain',
        'OpenAI API',
        'Vector Database (FAISS / ChromaDB)',
        'FastAPI',
        'Next.js',
        'TypeScript'
    ],

    lessons:
        'Working on this project showed that retrieval quality matters more than the choice of language model. Chunk size, overlap, and embedding model selection had a larger effect on answer accuracy than prompt changes alone. It also highlighted the importance of citing sources so users can verify answers.',

    imageUrl: '/rag-system.png',

    githubUrl: 'https://github.com/yashpatel-it/Simple_RAG_Chatbot',
}
    // {
    //     id: 'deaths-job',
    //     title: "Death's Job — 2D Game in Pygame",
    //     problem:
    //         'I wanted to build a small arcade-style game while staying close to the code, instead of relying on a full game engine with heavy abstractions.',
    //     solution:
    //         'Built a 2D arcade game in Python using Pygame, implementing my own game loop, physics updates, collision handling, and state management.',
    //     impact: 'The project helped me understand how real-time systems behave when timing, physics, and input handling are managed manually.',
    //     tech: ['Python', 'Pygame-CE', 'OOP', 'Game Physics'],
    //     lessons:
    //         'Simple games are a great way to learn real-time loops, state machines, and physics without the overhead of a full engine.',
    //     imageUrl:
    //         '/DeathJob.gif',
    //     githubUrl: 'https://github.com/IamVatsal/Deaths-Job',
    // },
    // {
    //     id: 'blog-app-nextjs',
    //     title: 'Blog App — Next.js 14 Full-Stack Platform',
    //     problem:
    //         'I wanted to build a modern blogging platform that goes beyond basic CRUD by leveraging Next.js 14’s Server Components and hybrid rendering architecture for performance and scalability.',
    //     solution:
    //         'Built a full-stack blog platform using Next.js 14 (App Router), MongoDB, and NextAuth with Google OAuth, implementing React Server Components for server-side rendering, client components for interactivity, pagination for scalability, and optimized database queries using Mongoose lean().',
    //     impact: 'The project helped me deeply understand hybrid rendering, authentication flows, server/client component boundaries, database optimization, and how modern full-stack React applications are architected for performance and SEO.',
    //     tech: [
    //         'Next.js 14',
    //         'React',
    //         'TypeScript',
    //         'MongoDB',
    //         'Mongoose',
    //         'NextAuth.js',
    //         'Google OAuth',
    //         'Tailwind CSS',
    //         'React Hook Form',
    //         'Markdown (MDEditor)',
    //     ],
    //     lessons:
    //         'Modern web apps require thoughtful separation between server and client logic, efficient database querying, authentication handling, and performance-first architecture decisions rather than just building features.',
    //     imageUrl:
    //         'https://raw.githubusercontent.com/IamVatsal/Blog_App_Nextjs/refs/heads/main/public/blog-app-screenshot.jpeg',
    //     githubUrl: 'https://github.com/IamVatsal/Blog_App_Nextjs',
    //     link: 'https://blog-app-nextjs-blush.vercel.app/',
    // },
    // {
    //     id: 'book-notes-webapp',
    //     title: 'Book Notes WebApp',
    //     problem:
    //         'I wanted a structured way to store and organize my reading notes instead of keeping scattered summaries across notebooks and random documents.',
    //     solution:
    //         'Built a full-stack web application using Node.js, Express, and PostgreSQL that allows users to add, edit, delete, categorize, search, and sort book notes, with authentication via Google OAuth and local strategy.',
    //     impact: 'The project strengthened my understanding of backend architecture, authentication systems, database design, and MVC structuring in real-world applications.',
    //     tech: [
    //         'HTML',
    //         'CSS',
    //         'JavaScript',
    //         'Node.js',
    //         'Express.js',
    //         'PostgreSQL',
    //         'Bootstrap',
    //         'Passport.js',
    //         'Google OAuth',
    //         'EJS',
    //     ],
    //     lessons:
    //         'Building a full-stack CRUD application with authentication taught me how real-world systems handle user sessions, database relationships, secure auth flows, and clean project structuring.',
    //     imageUrl:
    //         'https://raw.githubusercontent.com/IamVatsal/Book-Notes-WebApp/main/Images/Index%20Page.jpeg',
    //     githubUrl: 'https://github.com/IamVatsal/Book-Notes-WebApp',
    //     link: 'https://book-notes-webapp.onrender.com/',
    // },
];

export const SKILLS: SkillGroup[] = [
    {
        category: 'Languages',
        skills: ['C', 'Python', 'TypeScript', 'Java', 'C++', 'SQL'],
    },
    {
        category: 'Web & Backend',
        skills: ['Next.js', 'React', 'Node.js', 'Express', 'FastAPI'],
    },
    {
        category: 'AI & Machine Learning',
        skills: [
            'Neural Networks',
            'NumPy',
            'RAG',
            'Vector Search',
            'LLM APIs',
        ],
    },
    {
        category: 'Databases',
        skills: [
            'PostgreSQL',
            'MongoDB',
            'SQLite',
            'MySQL',
            'Qdrant',
        ],
    },
    {
        category: 'Systems & Infrastructure',
        skills: ['Linux', 'Docker', 'Git', 'REST API Design','Embedded Systems'],
    },
    // {
    //     category: 'Systems Concepts',
    //     skills: [
    //         'Game Loops',
    //         'Physics Simulation',
    //         'State Machines',
    //         'Collision Detection',
    //         'Real-Time Systems',
    //     ],
    // },
];

export const PHILOSOPHY = [
    {
        title: 'Fundamentals First',
        content:
            'Frameworks change quickly. Core concepts like algorithms, memory, and data flow do not. I focus on understanding the fundamentals so tools become interchangeable.',
    },
    {
        title: 'Abstractions Leak',
        content:
            'Frameworks are useful, but understanding what\'s happening underneath makes debugging, optimization, and design decisions much easier.',
    },
    {
        title: 'Build to Understand',
        content:
            'Reimplementing systems from scratch exposes edge cases, trade-offs, and constraints that tutorials often hide.',
    },
];
