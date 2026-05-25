'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  ArrowDown,
  Github,
  Linkedin,
  Twitter,
  Mail,
  MapPin,
  ExternalLink,
  Code2,
  ChevronUp,
  Menu,
  X,
  Sparkles,
  Send,
  Heart,
  Globe,
  Zap,
  Star,
  Settings,
  LogOut,
  ShieldCheck,
  KeyRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { AdminPanel } from '@/components/admin/admin-panel'
import { LoginDialog } from '@/components/admin/login-dialog'
import { ChangePasswordDialog } from '@/components/admin/change-password-dialog'
import { personalInfo as defaultPersonalInfo, projects as defaultProjects, skills as defaultSkills, stats as defaultStats, navLinks } from '@/lib/portfolio-data'

// ==========================================
// Types for database data
// ==========================================
interface DbPersonalInfo {
  id?: string
  name: string
  title: string
  tagline: string
  bio: string
  email: string
  location: string
  avatarUrl: string
  heroBgUrl: string
  github: string
  linkedin: string
  twitter: string
}

interface DbProject {
  id?: string
  title: string
  description: string
  longDescription: string
  techStack: string
  imageUrl: string
  liveUrl: string
  githubUrl: string
  featured: boolean
  order: number
}

interface DbSkill {
  id?: string
  name: string
  icon: string
  category: string
  order: number
}

interface DbStat {
  id?: string
  label: string
  value: string
  order: number
}

// ==========================================
// Animation Variants
// ==========================================
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ==========================================
// Section Wrapper with InView Animation
// ==========================================
function AnimatedSection({ children, className = '', id = '' }: { children: React.ReactNode; className?: string; id?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.section
      id={id}
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={staggerContainer}
      className={className}
    >
      {children}
    </motion.section>
  )
}

// ==========================================
// Navigation
// ==========================================
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      const sections = navLinks.map((link) => link.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-lg border-b shadow-sm' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#hero')
            }}
            className="text-lg font-bold tracking-tight hover:text-primary transition-colors"
          >
            &lt;{defaultPersonalInfo.name.split(' ')[0]} /&gt;
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeSection === link.href.replace('#', '')
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-md hover:bg-accent transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t"
            >
              <div className="py-3 space-y-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }}
                    className={`block px-3 py-2 rounded-md text-sm font-medium transition-all ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

// ==========================================
// Hero Section
// ==========================================
function HeroSection({ info }: { info: DbPersonalInfo }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${info.heroBgUrl || '/hero-bg.png'})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-primary/5 blur-xl"
          animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute top-1/3 right-20 w-32 h-32 rounded-full bg-primary/5 blur-xl"
          animate={{ y: [0, -20, 0], x: [0, -15, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-24 h-24 rounded-full bg-primary/5 blur-xl"
          animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
          <motion.div variants={scaleIn} className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
                <img
                  src={info.avatarUrl || '/avatar.png'}
                  alt={info.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-2 shadow-lg"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Code2 className="h-4 w-4" />
              </motion.div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp} className="mb-4">
            <Badge variant="secondary" className="px-4 py-1.5 text-sm font-medium gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              Selamat Datang di Website Saya
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4"
          >
            Halo, Saya{' '}
            <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-teal-500 bg-clip-text text-transparent">
              {info.name}
            </span>
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-xl sm:text-2xl text-muted-foreground mb-3 font-medium">
            {info.title}
          </motion.p>

          <motion.p variants={fadeInUp} className="text-base sm:text-lg text-muted-foreground/80 mb-8 max-w-2xl mx-auto">
            {info.tagline}
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="gap-2 text-base px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Zap className="h-4 w-4" />
              Lihat Project Saya
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 text-base px-8 py-6 rounded-full"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Mail className="h-4 w-4" />
              Hubungi Saya
            </Button>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex gap-4 justify-center mt-8">
            {[
              { icon: Github, href: info.github, label: 'GitHub' },
              { icon: Linkedin, href: info.linkedin, label: 'LinkedIn' },
              { icon: Twitter, href: info.twitter, label: 'Twitter' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border bg-background/50 hover:bg-accent hover:border-primary/30 transition-all duration-200 group"
                aria-label={social.label}
              >
                <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}

// ==========================================
// About Section
// ==========================================
function AboutSection({ info, statsData }: { info: DbPersonalInfo; statsData: DbStat[] }) {
  const displayStats = statsData.length > 0
    ? statsData
    : defaultStats.map((s, i) => ({ label: s.label, value: s.value, order: i }))

  return (
    <AnimatedSection id="about" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <Badge variant="outline" className="mb-4 gap-2">
            <Star className="h-3 w-3" />
            Tentang Saya
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Kenali Saya Lebih Dekat</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div variants={scaleIn} className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={info.avatarUrl || '/avatar.png'}
                alt={info.name}
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-2 text-white">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm font-medium">{info.location}</span>
                </div>
              </div>
            </div>
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-2xl border-2 border-primary/20" />
          </motion.div>

          <div className="space-y-6">
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
              {info.bio}
            </motion.p>

            <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
              Saya percaya bahwa teknologi harus mempermudah kehidupan orang. Setiap project yang saya buat
              selalu berfokus pada user experience dan kualitas kode yang bersih.
            </motion.p>

            <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-4 pt-4">
              {displayStats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-4 rounded-xl bg-accent/50 border"
                >
                  <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-500 to-teal-500 bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Button
                className="gap-2 rounded-full"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Lihat Project Saya
                <ExternalLink className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

// ==========================================
// Projects Section
// ==========================================
function ProjectsSection({ projectsData }: { projectsData: DbProject[] }) {
  const [showAll, setShowAll] = useState(false)
  const featuredProjects = projectsData.filter((p) => p.featured)
  const displayedProjects = showAll ? projectsData : featuredProjects.length > 0 ? featuredProjects : projectsData

  return (
    <AnimatedSection id="projects" className="py-20 sm:py-28 bg-accent/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <Badge variant="outline" className="mb-4 gap-2">
            <Globe className="h-3 w-3" />
            Portfolio
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Project yang Saya Buat</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berikut adalah beberapa project yang telah saya kerjakan. Setiap project dibuat dengan fokus pada
            kualitas, performa, dan pengalaman pengguna yang optimal.
          </p>
        </motion.div>

        <motion.div variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedProjects.map((project) => (
            <ProjectCard key={project.id || project.title} project={project} />
          ))}
        </motion.div>

        {projectsData.length > featuredProjects.length && featuredProjects.length > 0 && (
          <motion.div variants={fadeInUp} className="text-center mt-10">
            <Button
              variant="outline"
              size="lg"
              className="rounded-full gap-2"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? 'Tampilkan Lebih Sedikit' : `Lihat Semua Project (${projectsData.length})`}
            </Button>
          </motion.div>
        )}
      </div>
    </AnimatedSection>
  )
}

function ProjectCard({ project }: { project: DbProject }) {
  const techStackArray = project.techStack ? project.techStack.split(',').map((t) => t.trim()) : []

  return (
    <motion.div variants={fadeInUp}>
      <Card className="group overflow-hidden h-full hover:shadow-lg transition-all duration-300 border-0 shadow-md hover:-translate-y-1">
        <div className="relative h-48 bg-gradient-to-br from-orange-500/20 via-rose-500/20 to-teal-500/20 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-bold text-foreground/10 group-hover:text-foreground/20 transition-colors">
              {project.title.charAt(0)}
            </span>
          </div>
          {project.featured && (
            <div className="absolute top-3 right-3">
              <Badge className="gap-1 shadow-md">
                <Star className="h-3 w-3" />
                Featured
              </Badge>
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/90 text-black hover:bg-white transition-colors"
                  aria-label="Live demo"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-white/90 text-black hover:bg-white transition-colors"
                  aria-label="Source code"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        <CardContent className="p-5">
          <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {techStackArray.map((tech) => (
              <Badge key={tech} variant="secondary" className="text-xs font-normal">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// ==========================================
// Skills Section
// ==========================================
function SkillsSection({ skillsData }: { skillsData: DbSkill[] }) {
  const categories = [
    { key: 'frontend', label: 'Frontend', icon: '🎨' },
    { key: 'backend', label: 'Backend', icon: '⚙️' },
    { key: 'tools', label: 'Tools & Lainnya', icon: '🛠️' },
    { key: 'other', label: 'Lainnya', icon: '📦' },
  ]

  return (
    <AnimatedSection id="skills" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <Badge variant="outline" className="mb-4 gap-2">
            <Zap className="h-3 w-3" />
            Keahlian
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Tech Stack yang Saya Kuasai</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berikut adalah teknologi dan tools yang saya gunakan sehari-hari untuk membangun aplikasi.
          </p>
        </motion.div>

        <div className="space-y-12">
          {categories.map((category) => {
            const categorySkills = skillsData.filter((s) => s.category === category.key)
            if (categorySkills.length === 0) return null

            return (
              <motion.div key={category.key} variants={fadeInUp}>
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <span>{category.icon}</span>
                  {category.label}
                </h3>
                <motion.div variants={staggerContainer} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                  {categorySkills.map((skill) => (
                    <motion.div key={skill.id || skill.name} variants={scaleIn}>
                      <div className="flex flex-col items-center p-4 rounded-xl border bg-card hover:border-primary/30 hover:shadow-md transition-all duration-200 group cursor-default">
                        <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                          {skill.icon}
                        </span>
                        <span className="text-sm font-medium text-center">{skill.name}</span>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}

// ==========================================
// Contact Section
// ==========================================
function ContactSection({ info }: { info: DbPersonalInfo }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitStatus('success')
    setIsSubmitting(false)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitStatus('idle'), 3000)
  }

  return (
    <AnimatedSection id="contact" className="py-20 sm:py-28 bg-accent/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="text-center mb-16">
          <Badge variant="outline" className="mb-4 gap-2">
            <Send className="h-3 w-3" />
            Kontak
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Mari Berkolaborasi</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Punya ide project menarik? Atau ingin berdiskusi tentang teknologi? Jangan ragu untuk menghubungi saya!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div variants={fadeInUp} className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">Informasi Kontak</h3>
              <div className="space-y-4">
                <a
                  href={`mailto:${info.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl border bg-card hover:border-primary/30 hover:shadow-md transition-all group"
                >
                  <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Email</div>
                    <div className="font-medium">{info.email}</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-xl border bg-card">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Lokasi</div>
                    <div className="font-medium">{info.location}</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Ikuti Saya</h3>
              <div className="flex gap-3">
                {[
                  { icon: Github, href: info.github, label: 'GitHub' },
                  { icon: Linkedin, href: info.linkedin, label: 'LinkedIn' },
                  { icon: Twitter, href: info.twitter, label: 'Twitter' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border bg-card hover:border-primary/30 hover:shadow-md transition-all group"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card className="p-6 shadow-lg border-0">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="text-sm font-medium mb-2 block">Nama</label>
                  <Input
                    id="name"
                    placeholder="Nama Anda"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium mb-2 block">Email</label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="email@contoh.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium mb-2 block">Pesan</label>
                  <Textarea
                    id="message"
                    placeholder="Tulis pesan Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="rounded-xl resize-none"
                  />
                </div>
                <Button type="submit" className="w-full rounded-xl gap-2" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="h-4 w-4 border-2 border-current border-r-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Kirim Pesan
                    </>
                  )}
                </Button>

                <AnimatePresence>
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-center text-sm text-emerald-600 dark:text-emerald-400 font-medium"
                    >
                      Pesan berhasil dikirim! Saya akan segera membalas. ✨
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  )
}

// ==========================================
// Footer
// ==========================================
function Footer({ info }: { info: DbPersonalInfo }) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono font-bold text-foreground">
              &lt;{info.name.split(' ')[0]} /&gt;
            </span>
            <span>© {currentYear}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Dibuat dengan
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            menggunakan Next.js & Tailwind CSS
          </div>
          <div className="flex gap-3">
            {[
              { icon: Github, href: info.github, label: 'GitHub' },
              { icon: Linkedin, href: info.linkedin, label: 'LinkedIn' },
              { icon: Twitter, href: info.twitter, label: 'Twitter' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.label}
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ==========================================
// Scroll to Top Button
// ==========================================
function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 400)
    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-shadow z-50"
          aria-label="Scroll to top"
        >
          <ChevronUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// ==========================================
// Main Page
// ==========================================
export default function Home() {
  const [adminOpen, setAdminOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)
  const [changePasswordOpen, setChangePasswordOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authUser, setAuthUser] = useState<{ email: string; name: string } | null>(null)
  const [personalInfoData, setPersonalInfoData] = useState<DbPersonalInfo>(defaultPersonalInfo)
  const [projectsData, setProjectsData] = useState<DbProject[]>(defaultProjects.map((p, i) => ({
    ...p,
    techStack: p.techStack.join(','),
    longDescription: p.longDescription || '',
    imageUrl: p.imageUrl || '',
    liveUrl: p.liveUrl || '',
    githubUrl: p.githubUrl || '',
    order: i,
  })))
  const [skillsData, setSkillsData] = useState<DbSkill[]>(defaultSkills)
  const [statsData, setStatsData] = useState<DbStat[]>(defaultStats.map((s, i) => ({ ...s, order: i })))
  const [loading, setLoading] = useState(true)

  // Check auth status on mount
  useEffect(() => {
    fetch('/api/auth/session-check')
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          setIsAuthenticated(true)
          setAuthUser(data.user)
        }
      })
      .catch(() => {})
  }, [])

  const fetchPortfolioData = useCallback(async () => {
    try {
      const res = await fetch('/api/portfolio')
      if (!res.ok) throw new Error('Failed to fetch')
      const data = await res.json()

      if (data.personalInfo) setPersonalInfoData(data.personalInfo)
      if (data.projects && data.projects.length > 0) setProjectsData(data.projects)
      if (data.skills && data.skills.length > 0) setSkillsData(data.skills)
      if (data.stats && data.stats.length > 0) setStatsData(data.stats)
    } catch (error) {
      console.error('Failed to load portfolio data from DB, using defaults:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPortfolioData()
  }, [fetchPortfolioData])

  const handleDataChanged = () => {
    fetchPortfolioData()
  }

  const handleAdminClick = () => {
    if (isAuthenticated) {
      setAdminOpen(true)
    } else {
      setLoginOpen(true)
    }
  }

  const handleLoginSuccess = () => {
    setIsAuthenticated(true)
    // Fetch user info
    fetch('/api/auth/session-check')
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) setAuthUser(data.user)
      })
      .catch(() => {})
    // Open admin panel after successful login
    setAdminOpen(true)
  }

  const handleLogout = async () => {
    await fetch('/api/auth/callback/credentials', { method: 'POST', body: JSON.stringify({}) }).catch(() => {})
    // Use NextAuth sign out
    await fetch('/api/auth/signout', { method: 'POST' }).catch(() => {})
    setIsAuthenticated(false)
    setAuthUser(null)
    setAdminOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        <HeroSection info={personalInfoData} />
        <Separator className="max-w-6xl mx-auto" />
        <AboutSection info={personalInfoData} statsData={statsData} />
        <ProjectsSection projectsData={projectsData} />
        <SkillsSection skillsData={skillsData} />
        <ContactSection info={personalInfoData} />
      </main>
      <Footer info={personalInfoData} />
      <ScrollToTop />

      {/* Admin Button Group (bottom-left) */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 items-start">
        {/* Main Admin Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.3 }}
          onClick={handleAdminClick}
          className={`p-3 rounded-full shadow-lg hover:shadow-xl transition-all group ${
            isAuthenticated
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-primary text-primary-foreground'
          }`}
          aria-label={isAuthenticated ? 'Open admin panel' : 'Login as admin'}
        >
          {isAuthenticated ? (
            <Settings className="h-5 w-5 group-hover:rotate-90 transition-transform duration-300" />
          ) : (
            <ShieldCheck className="h-5 w-5" />
          )}
        </motion.button>

        {/* Authenticated User Actions */}
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-1.5"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border shadow-sm text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {authUser?.email || 'Admin'}
            </div>
            <button
              onClick={() => setChangePasswordOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border shadow-sm text-xs text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all"
            >
              <KeyRound className="h-3 w-3" />
              Ubah Password
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background border shadow-sm text-xs text-destructive hover:border-destructive/30 transition-all"
            >
              <LogOut className="h-3 w-3" />
              Logout
            </button>
          </motion.div>
        )}
      </div>

      {/* Login Dialog */}
      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Admin Panel (only accessible when authenticated) */}
      {isAuthenticated && (
        <AdminPanel
          open={adminOpen}
          onOpenChange={setAdminOpen}
          onDataChanged={handleDataChanged}
        />
      )}

      {/* Change Password Dialog */}
      <ChangePasswordDialog
        open={changePasswordOpen}
        onOpenChange={setChangePasswordOpen}
      />
    </div>
  )
}
