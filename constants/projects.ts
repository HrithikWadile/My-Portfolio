export const projects = [
  {
    title: "TenderFlow | AI Tender Automation Agent",
    slug: "tenderflow",
    tagline:
      "An intelligent AI agent system that automates tender proposal generation using RAG and multi-agent workflows, reducing manual effort from weeks to hours.",
    overview:
      "TenderFlow is an advanced AI agent built for automating the complex process of tender proposal generation. Using Retrieval Augmented Generation (RAG) combined with LangGraph's multi-agent orchestration, it intelligently analyzes requirements, retrieves relevant information, drafts proposals, and incorporates human-in-the-loop review checkpoints. This solution significantly accelerates the tender response process for consulting and enterprise workflows.",
    features: [
      "Multi-agent workflow with Analyze, Retrieve, Draft, and Review stages",
      "RAG-powered context retrieval using pgvector embeddings",
      "Human-in-the-loop checkpointing for quality control",
      "PostgreSQL-backed vector database for efficient retrieval",
      "FastAPI backend for robust and scalable deployment",
      "Intelligent proposal generation with LangGraph orchestration",
    ],
    techStack: [
      "FastAPI",
      "LangGraph",
      "RAG",
      "PostgreSQL",
      "pgvector",
      "Python",
      "Q-Hack Mannheim 2026",
    ],
    challenges: [
      "Orchestrating complex multi-agent workflows with proper context passing",
      "Implementing efficient vector embeddings and retrieval at scale",
      "Integrating human-in-the-loop checkpoints without disrupting automation",
      "Ensuring generated proposals meet quality and compliance standards",
      "Handling diverse tender document formats and requirements",
    ],
    learnings: [
      "Mastered LangGraph for complex agent orchestration workflows",
      "Gained deep expertise in RAG implementations and vector databases",
      "Enhanced understanding of production-grade AI system architecture",
      "Developed skills in building scalable FastAPI backends",
      "Improved ability to integrate HITL feedback loops in automated systems",
    ],
    feedback: false,
    links: {
      live: "https://github.com/Yash-Annapure/TenderFlow",
      github: "https://github.com/Yash-Annapure/TenderFlow",
    },
  },
  {
    title: "Smart Attendance System | Face Recognition",
    slug: "smart-attendance",
    tagline:
      "A real-time face recognition system for automated attendance tracking using computer vision and deep learning.",
    overview:
      "Smart Attendance System leverages advanced computer vision techniques to automate the attendance marking process. The system uses facial recognition to identify individuals in real-time, eliminating manual attendance procedures. Built with Python and OpenCV, it provides a robust and scalable solution for educational institutions and enterprises seeking to streamline their attendance management.",
    features: [
      "Real-time face detection and recognition from video streams",
      "Automated attendance logging and record management",
      "Support for multiple camera inputs and angles",
      "High accuracy facial identification using deep learning",
      "Database integration for attendance records",
      "Easy deployment across institutional networks",
    ],
    techStack: [
      "Python",
      "OpenCV",
      "Deep Learning",
      "Computer Vision",
      "SQLite",
    ],
    challenges: [
      "Achieving high accuracy under varying lighting conditions",
      "Handling different face orientations and angles",
      "Optimizing real-time processing for minimal latency",
      "Ensuring privacy and secure storage of biometric data",
      "Managing false positives in crowded environments",
    ],
    learnings: [
      "Deepened expertise in computer vision and facial recognition algorithms",
      "Enhanced understanding of OpenCV library capabilities",
      "Improved skills in optimizing real-time image processing",
      "Developed knowledge of biometric security best practices",
      "Gained experience in building production-ready CV systems",
    ],
    feedback: true,
    links: {
      live: "#",
      github: "https://github.com/HrithikWadile/Smart-Attendance-System",
    },
  },
  {
    title: "Bird Species Identification | Image + Audio CNN",
    slug: "bird-species-identification",
    tagline:
      "A multimodal deep learning classifier that identifies bird species using combined image and audio inputs, with published research validation.",
    overview:
      "This advanced machine learning project combines computer vision and audio processing to identify bird species with high accuracy. The model integrates CNN architectures to process both visual and acoustic features, creating a robust multimodal classifier. The research was optimized through rigorous testing and published in an international journal, demonstrating the effectiveness of multimodal approaches for wildlife identification.",
    features: [
      "Multimodal CNN architecture combining image and audio inputs",
      "High-accuracy bird species classification",
      "Robust audio feature extraction and processing",
      "Optimized model architecture for real-world deployment",
      "Research-backed validation and testing",
      "Published in international research journal",
    ],
    techStack: [
      "Python",
      "Deep Learning",
      "CNN",
      "TensorFlow/PyTorch",
      "Audio Processing",
      "Image Processing",
      "NumPy",
      "Scikit-learn",
    ],
    challenges: [
      "Effectively combining image and audio modalities in a single model",
      "Managing imbalanced datasets across bird species",
      "Extracting meaningful audio features for species identification",
      "Optimizing model performance without overfitting",
      "Validating results for publication in peer-reviewed venues",
    ],
    learnings: [
      "Mastered multimodal deep learning architectures and techniques",
      "Enhanced expertise in audio feature extraction and processing",
      "Developed skills in research methodology and academic publication",
      "Improved understanding of model optimization and validation",
      "Gained experience in handling complex machine learning projects",
    ],
    feedback: true,
    links: {
      live: "#",
      github: "https://github.com/Kireet7852/BirdWatcher_with_API",
    },
  },
];
