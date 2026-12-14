
export type ProjectOrigin = 'Coursework' | 'Personal' | 'Internship';

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  video?: string;
  categories: string[];
  tags: string[];
  origin: ProjectOrigin;
  howIBuilt: string;
  projectUrl?: string;
  githubUrl?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Omni-STEM Lite',
    description:
      'AI-powered accessibility assistant that helps visually impaired students understand STEM diagrams, graphs, equations, and educational documents through spoken explanations and voice-based interaction.',
    image: '/Images/OmniSTEM.png',
    categories: ['ai', 'accessibility', 'web'],
    tags: [
      'Python',
      'React',
      'FastAPI',
      'VLM',
      'LLM',
      'RAG',
      'FAISS',
      'Whisper',
    ],
    origin: 'Coursework',
    howIBuilt:
      'Built a full-stack application using React and FastAPI. I developed a two-stage AI pipeline where a vision model extracts diagram details into structured JSON, and an LLM uses that information with document retrieval to generate explanations. I also integrated speech-to-text and text-to-speech for voice-based accessibility.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Omni-Stem-Lite',
    highlights: [
      'AI-based STEM diagram and image understanding',
      'Two-stage vision extraction and reasoning pipeline',
      'Document-based question answering using FAISS',
      'Voice interaction for visually impaired students',
      'Structured extraction to reduce hallucinations',
    ],
  },

  {
    id: 2,
    title: 'Automated Bug Triage System',
    description:
      'AI-powered bug triage platform that analyses software bug reports and predicts the most suitable engineering team, confidence score, and bug flakiness probability.',
    image: '',
    categories: ['ai', 'ml', 'web'],
    tags: [
      'Python',
      'ANN',
      'Bayesian Network',
      'TensorFlow',
      'FastAPI',
      'React',
      'Vite',
      'Tailwind CSS',
      'gRPC',
    ],
    origin: 'Coursework',
    howIBuilt:
      'Developed a full-stack application with a React dashboard and FastAPI backend. I trained a neural network using bug-report data and used Bayesian Network probabilities to support the triage predictions. The frontend communicates with the backend through REST APIs. I also explored a separate gRPC implementation.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Automated-bug-triage',
    highlights: [
      'Automated bug assignment to engineering teams',
      'ANN-based prediction system',
      'Bayesian Network probability analysis',
      'Confidence score and flakiness prediction',
      'Interactive React dashboard',
    ],
  },

  {
    id: 3,
    title: 'Retail Store Analysis',
    description:
      'End-to-end retail analytics platform that analyses Superstore sales data using machine learning and data mining techniques to identify customer patterns, product associations, sales trends, and business insights.',
    image: '/Images/Store.png',
    categories: ['ml', 'data', 'web'],
    tags: [
      'Python',
      'Machine Learning',
      'Streamlit',
      'Pandas',
      'Scikit-learn',
      'K-Means',
      'Apriori',
      'Prophet',
    ],
    origin: 'Coursework',
    howIBuilt:
      'Worked with the Sample Superstore dataset to perform data cleaning, exploratory data analysis, and feature preparation. Implemented K-Means clustering for customer segmentation, Apriori for association rule mining, and forecasting techniques for sales trends. Used Streamlit to present the analysis and insights.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Super_Store_Analysis',
    highlights: [
      'Customer segmentation using K-Means',
      'Product association analysis using Apriori',
      'Sales forecasting',
      'Interactive analytics dashboard',
      'Business insights from sales data',
    ],
  },

  {
    id: 4,
    title: 'ChainSight',
    description:
      'AI-powered supply chain intelligence platform that uses machine learning and graph analytics to identify potential shipment delays, analyse supply chain dependencies, and simulate how disruptions can affect downstream operations.',
    image: '/Images/ChainSight.png',
    categories: ['ai', 'ml', 'data', 'web', 'demo'],
    tags: [
      'Python',
      'Machine Learning',
      'Graph Analytics',
      'NetworkX',
      'Random Forest',
      'Data Analysis',
      'Streamlit',
    ],
    origin: 'Personal',
    howIBuilt:
      'Built a supply chain analysis platform using shipment data, machine learning, and graph-based modelling. Developed a predictive pipeline to estimate delivery risks and used graph analytics to represent relationships between supply chain entities. Added disruption simulation to study how failures can affect connected suppliers and downstream operations.',
    projectUrl: 'https://chainsight-7ak8.onrender.com/',
    githubUrl: 'https://github.com/Dhruv-Tikhande/ChainSight',
    highlights: [
      'Machine learning-based shipment risk prediction',
      'Supply chain dependency visualisation',
      'Graph-based network analysis',
      'Disruption and cascading failure simulation',
      'Interactive supply chain intelligence dashboard',
    ],
  },

  {
    id: 5,
    title: 'MERN Auth',
    description:
      'Full-stack authentication application built with the MERN stack, demonstrating user registration, login, and secure authentication between a React frontend and Node.js backend.',
    image: '',
    categories: ['web', 'software'],
    tags: [
      'MongoDB',
      'Express.js',
      'React',
      'Node.js',
      'JavaScript',
      'Authentication',
    ],
    origin: 'Personal',
    howIBuilt:
      'Developed the frontend and backend as separate components using React and Node.js with Express. The application follows the MERN architecture, with MongoDB used for user data storage. The frontend communicates with backend authentication APIs.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/mern-auth-fullstack',
    highlights: [
      'MERN stack architecture',
      'Frontend and backend separation',
      'User authentication workflow',
      'MongoDB integration',
    ],
  },
  // {
  //   id: 5,
  //   title: 'Quiz App',
  //   description:
  //     'Interactive quiz application that allows users to answer questions, check their answers, and view their performance through a simple user interface.',
  //   image: '',
  //   categories: ['web', 'software'],
  //   tags: ['JavaScript', 'HTML', 'CSS', 'Web Development'],
  //   origin: 'Personal',
  //   howIBuilt:
  //     'TODO: Confirm the actual features, technologies, and implementation details before publishing this description.',
  //   highlights: [
  //     'Interactive quiz interface',
  //     'Question and answer handling',
  //     'Score calculation',
  //   ],
  // },

  {
    id: 6,
    title: 'Kick Off Mini Game',
    description:
      'Interactive football game developed during my internship at FireBird VR, featuring player controls, goalkeeper behaviour, and physics-based gameplay mechanics using Unity.',
    image: '/Images/KickOff.png',
    categories: ['game', 'ar-vr'],
    tags: [
      'Unity',
      'C#',
      'Game Development',
      'AR/VR',
      'Physics',
    ],
    origin: 'Internship',
    howIBuilt:
      'Worked on the football game using Unity and C#. Implemented gameplay mechanics involving player movement, interactions, goalkeeper behaviour, and Unity physics. Contributed to the development of the game during my internship at FireBird VR.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/KickOFF_UnityGame',
    highlights: [
      'Player movement and control mechanics',
      'Goalkeeper behaviour',
      'Unity physics integration',
      'Interactive football gameplay',
    ],
  },

  {
    id: 7,
    title: 'NPC System',
    description:
      'NPC simulation component developed during my internship at Silo Entertainment LLP, involving non-player character behaviour and interactions in a 3D environment.',
    image: '',
    categories: ['game', 'simulation'],
    tags: ['Unreal Engine 5', 'NPC', 'Game Development', 'Simulation'],
    origin: 'Internship',
    howIBuilt:
      'TODO: Confirm the exact NPC behaviour, AI logic, interaction systems, and implementation details from the Dining Hall Simulation before publishing.',
    highlights: [
      'NPC behaviour and interaction',
      '3D environment simulation',
      'Multiple NPCs operating in a shared environment',
    ],
  },

  {
    id: 8,
    title: 'Time Table Buddy Web App',
    description:
      'Full-stack lecture scheduling and enrollment management platform that helps faculties manage lecture slots while allowing students to view schedules, check availability, and manage enrollments.',
    image:
      'https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop',
    categories: ['web', 'software'],
    tags: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Tailwind CSS',
    ],
    origin: 'Coursework',
    howIBuilt:
      'Developed a three-tier application with a React and TypeScript frontend, Express and Node.js backend, and MongoDB database. Implemented REST APIs, JWT-based authentication, and scheduling logic to manage lecture slots, enrollments, and waitlists.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Timetable_Buddy',
    highlights: [
      'Faculty-based lecture scheduling',
      'Student timetable management',
      'Prevents scheduling conflicts',
      'Enrollment and waitlist management',
      'JWT-based authentication',
    ],
  },

  {
    id: 9,
    title: 'Diamond Price Prediction',
    description:
      'End-to-end machine learning application that predicts diamond prices based on characteristics such as carat, cut, colour, clarity, and physical dimensions.',
    image:
      'https://media.istockphoto.com/id/184303311/photo/three-beautiful-diamonds-on-a-black-background.jpg?s=612x612&w=0&k=20&c=_TUKoUkjTrsD78SHfFm4Oyy4r2RHv27-VczB-Zcxivo=',
    categories: ['ml', 'data'],
    tags: [
      'Python',
      'Machine Learning',
      'Random Forest',
      'Linear Regression',
      'Pandas',
      'Scikit-learn',
    ],
    origin: 'Personal',
    howIBuilt:
      'Built a complete regression pipeline involving data cleaning, categorical encoding, feature engineering, and model evaluation. Compared Linear Regression with Random Forest and selected the Random Forest Regressor as the final model. Saved the trained model for future predictions.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Diamond_Price_Prediction',
    highlights: [
      'End-to-end ML pipeline',
      'Feature engineering and data preprocessing',
      'Linear Regression and Random Forest comparison',
      'Random Forest R² score of 0.981 in the documented evaluation',
      'Model saving and prediction support',
    ],
  },

  {
    id: 10,
    title: 'Mushroom Classification',
    description:
      'Machine learning classification system that predicts whether a mushroom is edible or poisonous based on physical characteristics such as cap shape, colour, stem dimensions, and habitat.',
    image:
      'https://media.istockphoto.com/id/621261052/photo/amanita-muscaria-family.jpg?s=612x612&w=0&k=20&c=mvATY1PM8SaY99rE_wo2lURjW-Ggf99cePP59Vp1-8o=',
    categories: ['ml', 'data'],
    tags: [
      'Python',
      'Machine Learning',
      'Random Forest',
      'Decision Tree',
      'Pandas',
      'Scikit-learn',
    ],
    origin: 'Personal',
    howIBuilt:
      'Built a classification pipeline using mushroom characteristic data. Performed missing-value analysis, exploratory data analysis, categorical encoding, and train-test splitting. Compared Decision Tree and Random Forest models, then saved the trained model and encoder for future predictions.',
    githubUrl: 'https://github.com/Dhruv-Tikhande/Mushroom_Edibility_Prediction',
    highlights: [
      'Edible vs poisonous classification',
      'Exploratory data analysis',
      'Categorical feature encoding',
      'Decision Tree and Random Forest comparison',
      '99.75% accuracy in the documented evaluation',
    ],
  },

  {
    id: 11,
    title: 'Flight Management System',
    description:
      'Java-based desktop flight booking application that allows users to register, search flights, book tickets, generate boarding passes, and manage their booking history. Includes a separate admin module for flight and customer management.',
    image:
      'https://images.pexels.com/photos/358319/pexels-photo-358319.jpeg',
    categories: ['software', 'database'],
    tags: [
      'Java',
      'Java Swing',
      'MySQL',
      'JDBC',
      'NetBeans',
    ],
    origin: 'Coursework',
    howIBuilt:
      'Developed a desktop application using Java Swing in NetBeans. Connected the application to a MySQL database using JDBC to store user details, flight information, and bookings. Created separate user and admin modules for booking operations and flight management.',
    githubUrl:
      'https://github.com/Dhruv-Tikhande/Flight_Management_System__NetBeans',
    highlights: [
      'User registration and login',
      'Flight search and ticket booking',
      'Boarding pass generation',
      'Booking history management',
      'Admin dashboard for flight management',
      'MySQL database integration',
    ],
  },


];
