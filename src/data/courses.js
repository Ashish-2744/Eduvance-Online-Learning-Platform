export const courses = [
  {
    id: 1,
    title: "Mastering React & Framer Motion",
    instructor: "Sarah Drasner",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    progress: 75,
    lessons: 24,
    duration: "12h 30m",
    category: "Design",
    curriculum: [
      { id: "l1", title: "Introduction to Motion", duration: "10:00", video: "https://vjs.zencdn.net/v/oceans.mp4" },
      { id: "l2", title: "Keyframes and Transitions", duration: "15:45", video: "https://media.w3.org/2010/05/sintel/trailer.mp4" },
      { id: "l3", title: "Physics-based Animations", duration: "20:30", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: "l4", title: "Orchestrating Complex Scenes", duration: "25:15", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
      { id: "l5", title: "SVG Animations with Framer", duration: "18:40", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
    ]
  },
  {
    id: 2,
    title: "Advanced Node.js Microservices",
    instructor: "Andrew Mead",
    thumbnail: "https://images.unsplash.com/photo-1533709752211-118fcaf03312?auto=format&fit=crop&q=80&w=800",
    progress: 30,
    lessons: 42,
    duration: "18h 15m",
    category: "Development",
    curriculum: [
      { id: "l1", title: "Dockerizing Node Apps", duration: "12:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: "l2", title: "Redis Caching Strategies", duration: "18:20", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
      { id: "l3", title: "Event-Driven Architecture", duration: "22:15", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
      { id: "l4", title: "Kubernetes Deployment", duration: "30:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
    ]
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    instructor: "Gary Simon",
    thumbnail: "https://images.unsplash.com/photo-1541462608141-ad4d4f9d3fb9?auto=format&fit=crop&q=80&w=800",
    progress: 10,
    lessons: 15,
    duration: "8h 45m",
    category: "Design",
    curriculum: [
      { id: "l1", title: "Colors & Typography", duration: "14:00", video: "https://vjs.zencdn.net/v/oceans.mp4" },
      { id: "l2", title: "Grid Systems & Layout", duration: "10:30", video: "https://media.w3.org/2010/05/sintel/trailer.mp4" },
      { id: "l3", title: "Prototyping in Figma", duration: "25:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: "l4", title: "User Research Basics", duration: "20:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    ]
  },
  {
    id: 4,
    title: "Python for Data Science",
    instructor: "Jose Portilla",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 58,
    duration: "25h 00m",
    category: "Data Science",
    curriculum: [
      { id: "l1", title: "NumPy Basics", duration: "11:30", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { id: "l2", title: "Pandas DataFrames", duration: "15:45", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: "l3", title: "Matplotlib Visualization", duration: "20:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
      { id: "l4", title: "Scikit-Learn Intro", duration: "25:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
    ]
  },
  {
    id: 5,
    title: "Full Stack Web Development",
    instructor: "Colt Steele",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 120,
    duration: "45h 30m",
    category: "Development",
    curriculum: [
      { id: "l1", title: "HTML/CSS Fundamentals", duration: "20:00", video: "https://vjs.zencdn.net/v/oceans.mp4" },
      { id: "l2", title: "JavaScript ES6+", duration: "25:30", video: "https://media.w3.org/2010/05/sintel/trailer.mp4" },
      { id: "l3", title: "Database Design with MongoDB", duration: "30:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: "l4", title: "Express.js Backend", duration: "28:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    ]
  },
  {
    id: 6,
    title: "Digital Marketing Masterclass",
    instructor: "Seth Godin",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 32,
    duration: "10h 15m",
    category: "Business",
    curriculum: [
      { id: "l1", title: "Marketing Fundamentals", duration: "12:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { id: "l2", title: "SEO Strategies", duration: "15:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: "l3", title: "Social Media Advertising", duration: "18:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
    ]
  },
  {
    id: 7,
    title: "Cyber Security Fundamentals",
    instructor: "Kevin Mitnick",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 28,
    duration: "15h 45m",
    category: "Development",
    curriculum: [
      { id: "l1", title: "Intro to Kali Linux", duration: "18:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
      { id: "l2", title: "Network Penetration Testing", duration: "22:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
      { id: "l3", title: "Ethical Hacking Tools", duration: "20:00", video: "https://vjs.zencdn.net/v/oceans.mp4" },
    ]
  },
  {
    id: 8,
    title: "Modern Photography Guide",
    instructor: "Brandon Woelfel",
    thumbnail: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 18,
    duration: "6h 30m",
    category: "Photography",
    curriculum: [
      { id: "l1", title: "Lighting Basics", duration: "10:00", video: "https://media.w3.org/2010/05/sintel/trailer.mp4" },
      { id: "l2", title: "Portrait Composition", duration: "12:30", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: "l3", title: "Editing in Lightroom", duration: "15:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    ]
  },
  {
    id: 9,
    title: "Mastering Machine Learning",
    instructor: "Andrew Ng",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 65,
    duration: "30h 00m",
    category: "Data Science",
    curriculum: [
      { id: "l1", title: "Linear Regression", duration: "15:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { id: "l2", title: "Neural Networks", duration: "25:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: "l3", title: "Support Vector Machines", duration: "22:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
    ]
  },
  {
    id: 10,
    title: "The Art of Public Speaking",
    instructor: "Simon Sinek",
    thumbnail: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 12,
    duration: "5h 45m",
    category: "Business",
    curriculum: [
      { id: "l1", title: "Overcoming Fear", duration: "10:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
      { id: "l2", title: "Storytelling Techniques", duration: "15:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4" },
      { id: "l3", title: "Body Language Basics", duration: "12:00", video: "https://vjs.zencdn.net/v/oceans.mp4" },
    ]
  },
  {
    id: 11,
    title: "Advanced Artificial Intelligence",
    instructor: "Geoffrey Hinton",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 45,
    duration: "20h 00m",
    category: "Data Science",
    curriculum: [
      { id: "l1", title: "Deep Learning Architectures", duration: "18:00", video: "https://media.w3.org/2010/05/sintel/trailer.mp4" },
      { id: "l2", title: "Transformers and LLMs", duration: "25:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4" },
      { id: "l3", title: "Reinforcement Learning", duration: "30:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4" },
    ]
  },
  {
    id: 12,
    title: "Mobile App Development with Flutter",
    instructor: "Maximilian Schwarzmüller",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800",
    progress: 0,
    lessons: 80,
    duration: "35h 30m",
    category: "Development",
    curriculum: [
      { id: "l1", title: "Dart Fundamentals", duration: "12:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" },
      { id: "l2", title: "Building Responsive UIs", duration: "20:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4" },
      { id: "l3", title: "State Management with Provider", duration: "22:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4" },
      { id: "l4", title: "Native Features Integration", duration: "25:00", video: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4" },
    ]
  }
];

