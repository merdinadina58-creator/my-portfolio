// ==========================================
// 🎨 PERSONAL PORTFOLIO - DATA CONFIGURATION
// ==========================================
// Edit this file to customize your portfolio website!
// Just replace the values below with your own information.

export const personalInfo = {
  name: "Alex Developer",
  title: "Full-Stack Developer & Creator",
  tagline: "Building digital experiences that make a difference",
  bio: "Saya adalah seorang developer yang passionate dalam membangun aplikasi web dan mobile. Dengan pengalaman lebih dari 5 tahun, saya selalu berusaha menciptakan solusi digital yang inovatif dan berdampak positif bagi pengguna.",
  email: "hello@alexdev.com",
  location: "Jakarta, Indonesia",
  avatarUrl: "/avatar.png",
  heroBgUrl: "/hero-bg.png",
  socials: {
    github: "https://github.com/alexdev",
    linkedin: "https://linkedin.com/in/alexdev",
    twitter: "https://twitter.com/alexdev",
  },
};

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "TaskFlow",
    description: "Aplikasi manajemen tugas kolaboratif untuk tim",
    longDescription:
      "TaskFlow adalah platform manajemen proyek yang memungkinkan tim untuk berkolaborasi secara real-time. Dilengkapi dengan fitur Kanban board, timeline, dan integrasi dengan berbagai tools populer.",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Socket.io"],
    imageUrl: "/projects/taskflow.png",
    liveUrl: "https://taskflow.app",
    githubUrl: "https://github.com/alexdev/taskflow",
    featured: true,
  },
  {
    id: 2,
    title: "FinTrack",
    description: "Tracker keuangan pribadi dengan AI insights",
    longDescription:
      "FinTrack membantu pengguna mengelola keuangan pribadi dengan fitur tracking pengeluaran, budgeting, dan AI-powered insights untuk memberikan rekomendasi penghematan.",
    techStack: ["React Native", "Node.js", "MongoDB", "OpenAI API"],
    imageUrl: "/projects/fintrack.png",
    liveUrl: "https://fintrack.id",
    githubUrl: "https://github.com/alexdev/fintrack",
    featured: true,
  },
  {
    id: 3,
    title: "LearnHub",
    description: "Platform e-learning dengan video interaktif",
    longDescription:
      "LearnHub adalah platform pembelajaran online yang menyediakan kursus interaktif dengan video streaming, quiz real-time, dan sertifikasi digital.",
    techStack: ["Next.js", "Tailwind CSS", "Supabase", "Stripe"],
    imageUrl: "/projects/learnhub.png",
    liveUrl: "https://learnhub.io",
    featured: true,
  },
  {
    id: 4,
    title: "ChatConnect",
    description: "Real-time chat app dengan end-to-end encryption",
    longDescription:
      "ChatConnect adalah aplikasi messaging yang mengutamakan privasi dengan enkripsi end-to-end, mendukung group chat, file sharing, dan voice messages.",
    techStack: ["React", "Firebase", "WebRTC", "TensorFlow.js"],
    imageUrl: "/projects/chatconnect.png",
    githubUrl: "https://github.com/alexdev/chatconnect",
    featured: false,
  },
  {
    id: 5,
    title: "WeatherNow",
    description: "Aplikasi cuaca dengan prediksi AI",
    longDescription:
      "WeatherNow memberikan prakiraan cuaca yang akurat dengan bantuan AI. Dilengkapi dengan widget homescreen, notifikasi cuaca extreme, dan radar interaktif.",
    techStack: ["Flutter", "Dart", "Weather API", "SQLite"],
    imageUrl: "/projects/weathernow.png",
    liveUrl: "https://weathernow.app",
    featured: false,
  },
  {
    id: 6,
    title: "DevPortfolio",
    description: "Template portfolio untuk developer",
    longDescription:
      "DevPortfolio adalah template open-source untuk membuat website portfolio developer. Dibangun dengan Next.js dan Tailwind CSS, mudah dikustomisasi.",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    imageUrl: "/projects/devportfolio.png",
    githubUrl: "https://github.com/alexdev/devportfolio",
    featured: false,
  },
];

export interface Skill {
  name: string;
  icon: string;
  category: "frontend" | "backend" | "tools" | "other";
}

export const skills: Skill[] = [
  // Frontend
  { name: "React", icon: "⚛️", category: "frontend" },
  { name: "Next.js", icon: "▲", category: "frontend" },
  { name: "TypeScript", icon: "📘", category: "frontend" },
  { name: "Tailwind CSS", icon: "🎨", category: "frontend" },
  { name: "React Native", icon: "📱", category: "frontend" },
  { name: "Framer Motion", icon: "✨", category: "frontend" },
  // Backend
  { name: "Node.js", icon: "🟢", category: "backend" },
  { name: "Express", icon: "🚂", category: "backend" },
  { name: "Prisma", icon: "💎", category: "backend" },
  { name: "PostgreSQL", icon: "🐘", category: "backend" },
  { name: "MongoDB", icon: "🍃", category: "backend" },
  { name: "Socket.io", icon: "🔌", category: "backend" },
  // Tools
  { name: "Git", icon: "📦", category: "tools" },
  { name: "Docker", icon: "🐳", category: "tools" },
  { name: "Vercel", icon: "🚀", category: "tools" },
  { name: "Figma", icon: "🎯", category: "tools" },
  { name: "VS Code", icon: "💻", category: "tools" },
  { name: "Linux", icon: "🐧", category: "tools" },
];

export const stats = [
  { label: "Tahun Pengalaman", value: "5+" },
  { label: "Project Selesai", value: "30+" },
  { label: "Klien Puas", value: "20+" },
  { label: "Open Source Contrib", value: "50+" },
];

export const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Project", href: "#projects" },
  { label: "Keahlian", href: "#skills" },
  { label: "Kontak", href: "#contact" },
];
