import { db } from '@/lib/db'

async function seed() {
  console.log('🌱 Seeding database...')

  // Seed Personal Info
  const existingInfo = await db.personalInfo.findFirst()
  if (!existingInfo) {
    await db.personalInfo.create({
      data: {
        name: 'Alex Developer',
        title: 'Full-Stack Developer & Creator',
        tagline: 'Building digital experiences that make a difference',
        bio: 'Saya adalah seorang developer yang passionate dalam membangun aplikasi web dan mobile. Dengan pengalaman lebih dari 5 tahun, saya selalu berusaha menciptakan solusi digital yang inovatif dan berdampak positif bagi pengguna.',
        email: 'hello@alexdev.com',
        location: 'Jakarta, Indonesia',
        avatarUrl: '/avatar.png',
        heroBgUrl: '/hero-bg.png',
        github: 'https://github.com/alexdev',
        linkedin: 'https://linkedin.com/in/alexdev',
        twitter: 'https://twitter.com/alexdev',
      },
    })
    console.log('✅ Personal info seeded')
  } else {
    console.log('⏭️ Personal info already exists')
  }

  // Seed Projects
  const existingProjects = await db.project.count()
  if (existingProjects === 0) {
    await db.project.createMany({
      data: [
        {
          title: 'TaskFlow',
          description: 'Aplikasi manajemen tugas kolaboratif untuk tim',
          longDescription: 'TaskFlow adalah platform manajemen proyek yang memungkinkan tim untuk berkolaborasi secara real-time. Dilengkapi dengan fitur Kanban board, timeline, dan integrasi dengan berbagai tools populer.',
          techStack: 'Next.js,TypeScript,Prisma,PostgreSQL,Socket.io',
          imageUrl: '/projects/taskflow.png',
          liveUrl: 'https://taskflow.app',
          githubUrl: 'https://github.com/alexdev/taskflow',
          featured: true,
          order: 0,
        },
        {
          title: 'FinTrack',
          description: 'Tracker keuangan pribadi dengan AI insights',
          longDescription: 'FinTrack membantu pengguna mengelola keuangan pribadi dengan fitur tracking pengeluaran, budgeting, dan AI-powered insights untuk memberikan rekomendasi penghematan.',
          techStack: 'React Native,Node.js,MongoDB,OpenAI API',
          imageUrl: '/projects/fintrack.png',
          liveUrl: 'https://fintrack.id',
          githubUrl: 'https://github.com/alexdev/fintrack',
          featured: true,
          order: 1,
        },
        {
          title: 'LearnHub',
          description: 'Platform e-learning dengan video interaktif',
          longDescription: 'LearnHub adalah platform pembelajaran online yang menyediakan kursus interaktif dengan video streaming, quiz real-time, dan sertifikasi digital.',
          techStack: 'Next.js,Tailwind CSS,Supabase,Stripe',
          imageUrl: '/projects/learnhub.png',
          liveUrl: 'https://learnhub.io',
          featured: true,
          order: 2,
        },
        {
          title: 'ChatConnect',
          description: 'Real-time chat app dengan end-to-end encryption',
          longDescription: 'ChatConnect adalah aplikasi messaging yang mengutamakan privasi dengan enkripsi end-to-end, mendukung group chat, file sharing, dan voice messages.',
          techStack: 'React,Firebase,WebRTC,TensorFlow.js',
          imageUrl: '/projects/chatconnect.png',
          githubUrl: 'https://github.com/alexdev/chatconnect',
          featured: false,
          order: 3,
        },
        {
          title: 'WeatherNow',
          description: 'Aplikasi cuaca dengan prediksi AI',
          longDescription: 'WeatherNow memberikan prakiraan cuaca yang akurat dengan bantuan AI. Dilengkapi dengan widget homescreen, notifikasi cuaca extreme, dan radar interaktif.',
          techStack: 'Flutter,Dart,Weather API,SQLite',
          imageUrl: '/projects/weathernow.png',
          liveUrl: 'https://weathernow.app',
          featured: false,
          order: 4,
        },
        {
          title: 'DevPortfolio',
          description: 'Template portfolio untuk developer',
          longDescription: 'DevPortfolio adalah template open-source untuk membuat website portfolio developer. Dibangun dengan Next.js dan Tailwind CSS, mudah dikustomisasi.',
          techStack: 'Next.js,Tailwind CSS,Framer Motion,Vercel',
          imageUrl: '/projects/devportfolio.png',
          githubUrl: 'https://github.com/alexdev/devportfolio',
          featured: false,
          order: 5,
        },
      ],
    })
    console.log('✅ Projects seeded')
  } else {
    console.log('⏭️ Projects already exist')
  }

  // Seed Skills
  const existingSkills = await db.skill.count()
  if (existingSkills === 0) {
    await db.skill.createMany({
      data: [
        { name: 'React', icon: '⚛️', category: 'frontend', order: 0 },
        { name: 'Next.js', icon: '▲', category: 'frontend', order: 1 },
        { name: 'TypeScript', icon: '📘', category: 'frontend', order: 2 },
        { name: 'Tailwind CSS', icon: '🎨', category: 'frontend', order: 3 },
        { name: 'React Native', icon: '📱', category: 'frontend', order: 4 },
        { name: 'Framer Motion', icon: '✨', category: 'frontend', order: 5 },
        { name: 'Node.js', icon: '🟢', category: 'backend', order: 6 },
        { name: 'Express', icon: '🚂', category: 'backend', order: 7 },
        { name: 'Prisma', icon: '💎', category: 'backend', order: 8 },
        { name: 'PostgreSQL', icon: '🐘', category: 'backend', order: 9 },
        { name: 'MongoDB', icon: '🍃', category: 'backend', order: 10 },
        { name: 'Socket.io', icon: '🔌', category: 'backend', order: 11 },
        { name: 'Git', icon: '📦', category: 'tools', order: 12 },
        { name: 'Docker', icon: '🐳', category: 'tools', order: 13 },
        { name: 'Vercel', icon: '🚀', category: 'tools', order: 14 },
        { name: 'Figma', icon: '🎯', category: 'tools', order: 15 },
        { name: 'VS Code', icon: '💻', category: 'tools', order: 16 },
        { name: 'Linux', icon: '🐧', category: 'tools', order: 17 },
      ],
    })
    console.log('✅ Skills seeded')
  } else {
    console.log('⏭️ Skills already exist')
  }

  // Seed Stats
  const existingStats = await db.stat.count()
  if (existingStats === 0) {
    await db.stat.createMany({
      data: [
        { label: 'Tahun Pengalaman', value: '5+', order: 0 },
        { label: 'Project Selesai', value: '30+', order: 1 },
        { label: 'Klien Puas', value: '20+', order: 2 },
        { label: 'Open Source Contrib', value: '50+', order: 3 },
      ],
    })
    console.log('✅ Stats seeded')
  } else {
    console.log('⏭️ Stats already exist')
  }

  console.log('🎉 Seeding complete!')
}

seed()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
