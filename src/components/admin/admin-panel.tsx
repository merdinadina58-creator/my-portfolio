'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Settings,
  User,
  FolderKanban,
  Wrench,
  BarChart3,
  Plus,
  Trash2,
  Save,
  Loader2,
  Check,
  GripVertical,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'

// ==========================================
// Types
// ==========================================
interface PersonalInfoData {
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

interface ProjectData {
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

interface SkillData {
  id?: string
  name: string
  icon: string
  category: string
  order: number
}

interface StatData {
  id?: string
  label: string
  value: string
  order: number
}

interface AdminPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onDataChanged: () => void
}

// ==========================================
// Save Button with Feedback
// ==========================================
function SaveButton({ onSave, isSaving }: { onSave: () => void; isSaving: boolean }) {
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    await onSave()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <Button onClick={handleSave} disabled={isSaving} size="sm" className="gap-1.5">
      {isSaving ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : saved ? (
        <Check className="h-3.5 w-3.5" />
      ) : (
        <Save className="h-3.5 w-3.5" />
      )}
      {isSaving ? 'Menyimpan...' : saved ? 'Tersimpan!' : 'Simpan'}
    </Button>
  )
}

// ==========================================
// Personal Info Tab
// ==========================================
function PersonalInfoTab() {
  const [info, setInfo] = useState<PersonalInfoData>({
    name: '', title: '', tagline: '', bio: '', email: '',
    location: '', avatarUrl: '', heroBgUrl: '', github: '', linkedin: '', twitter: '',
  })
  const [isSaving, setIsSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/portfolio/personal')
      .then((r) => r.json())
      .then((data) => {
        if (data) setInfo(data)
      })
      .finally(() => setLoading(false))
  }, [])

  const handleSave = async () => {
    setIsSaving(true)
    await fetch('/api/portfolio/personal', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(info),
    })
    setIsSaving(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const fields = [
    { key: 'name' as const, label: 'Nama' },
    { key: 'title' as const, label: 'Title/Profesi' },
    { key: 'tagline' as const, label: 'Tagline' },
    { key: 'email' as const, label: 'Email' },
    { key: 'location' as const, label: 'Lokasi' },
    { key: 'avatarUrl' as const, label: 'URL Avatar' },
    { key: 'heroBgUrl' as const, label: 'URL Hero Background' },
    { key: 'github' as const, label: 'GitHub URL' },
    { key: 'linkedin' as const, label: 'LinkedIn URL' },
    { key: 'twitter' as const, label: 'Twitter URL' },
  ]

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div key={field.key}>
          <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
            {field.label}
          </label>
          <Input
            value={info[field.key]}
            onChange={(e) => setInfo({ ...info, [field.key]: e.target.value })}
            className="rounded-lg text-sm"
            placeholder={field.label}
          />
        </div>
      ))}
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Bio</label>
        <Textarea
          value={info.bio}
          onChange={(e) => setInfo({ ...info, bio: e.target.value })}
          className="rounded-lg text-sm resize-none"
          rows={4}
          placeholder="Tentang Anda..."
        />
      </div>
      <div className="flex justify-end pt-2">
        <SaveButton onSave={handleSave} isSaving={isSaving} />
      </div>
    </div>
  )
}

// ==========================================
// Projects Tab
// ==========================================
function ProjectsTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [projects, setProjects] = useState<ProjectData[]>([])
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null)
  const [isSaving, setIsSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  const fetchProjects = async () => {
    const res = await fetch('/api/portfolio/projects')
    const data = await res.json()
    setProjects(data)
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/portfolio/projects')
      .then((r) => r.json())
      .then((data) => {
        setProjects(data)
        setLoading(false)
      })
  }, [])

  const handleNewProject = () => {
    setEditingProject({
      title: '', description: '', longDescription: '', techStack: '',
      imageUrl: '', liveUrl: '', githubUrl: '', featured: false, order: projects.length,
    })
  }

  const handleSaveProject = async () => {
    if (!editingProject) return
    setIsSaving(true)

    try {
      if (editingProject.id) {
        await fetch('/api/portfolio/projects', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(editingProject),
        })
      } else {
        await fetch('/api/portfolio/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...editingProject,
            techStack: editingProject.techStack,
          }),
        })
      }

      setEditingProject(null)
      fetchProjects()
      onDataChanged()
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteProject = async (id: string) => {
    await fetch(`/api/portfolio/projects/${id}`, { method: 'DELETE' })
    fetchProjects()
    onDataChanged()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Project List */}
      {!editingProject && (
        <>
          <div className="space-y-2">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center gap-2 p-3 rounded-lg border bg-card hover:border-primary/30 transition-colors group"
              >
                <GripVertical className="h-4 w-4 text-muted-foreground/50 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm truncate">{project.title}</span>
                    {project.featured && (
                      <Badge variant="secondary" className="text-[10px] px-1.5 py-0">Featured</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{project.description}</p>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0"
                    onClick={() => setEditingProject(project)}
                  >
                    <Settings className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-destructive hover:text-destructive"
                    onClick={() => project.id && handleDeleteProject(project.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full gap-2" onClick={handleNewProject}>
            <Plus className="h-4 w-4" />
            Tambah Project
          </Button>
        </>
      )}

      {/* Edit Project Form */}
      {editingProject && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">
              {editingProject.id ? 'Edit Project' : 'Project Baru'}
            </h4>
            <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => setEditingProject(null)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Judul</label>
            <Input
              value={editingProject.title}
              onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
              className="rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Deskripsi Singkat</label>
            <Input
              value={editingProject.description}
              onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
              className="rounded-lg text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Deskripsi Panjang</label>
            <Textarea
              value={editingProject.longDescription}
              onChange={(e) => setEditingProject({ ...editingProject, longDescription: e.target.value })}
              className="rounded-lg text-sm resize-none"
              rows={3}
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">
              Tech Stack <span className="text-muted-foreground/60">(pisah dengan koma)</span>
            </label>
            <Input
              value={editingProject.techStack}
              onChange={(e) => setEditingProject({ ...editingProject, techStack: e.target.value })}
              className="rounded-lg text-sm"
              placeholder="Next.js, TypeScript, Prisma"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Live URL</label>
              <Input
                value={editingProject.liveUrl}
                onChange={(e) => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                className="rounded-lg text-sm"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">GitHub URL</label>
              <Input
                value={editingProject.githubUrl}
                onChange={(e) => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                className="rounded-lg text-sm"
                placeholder="https://github.com/..."
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Image URL</label>
            <Input
              value={editingProject.imageUrl}
              onChange={(e) => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
              className="rounded-lg text-sm"
              placeholder="/projects/image.png"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="featured"
              checked={editingProject.featured}
              onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
              className="rounded"
            />
            <label htmlFor="featured" className="text-sm">Featured Project</label>
          </div>
          <div className="flex gap-2 pt-2">
            <Button onClick={handleSaveProject} disabled={isSaving} className="gap-1.5 flex-1">
              {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
              Simpan
            </Button>
            <Button variant="outline" onClick={() => setEditingProject(null)}>Batal</Button>
          </div>
        </div>
      )}
    </div>
  )
}

// ==========================================
// Skills Tab
// ==========================================
function SkillsTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [skills, setSkills] = useState<SkillData[]>([])
  const [newSkill, setNewSkill] = useState({ name: '', icon: '📘', category: 'frontend' })
  const [loading, setLoading] = useState(true)

  const fetchSkills = async () => {
    const res = await fetch('/api/portfolio/skills')
    const data = await res.json()
    setSkills(data)
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/portfolio/skills')
      .then((r) => r.json())
      .then((data) => {
        setSkills(data)
        setLoading(false)
      })
  }, [])

  const handleAddSkill = async () => {
    if (!newSkill.name.trim()) return
    await fetch('/api/portfolio/skills', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newSkill),
    })
    setNewSkill({ name: '', icon: '📘', category: 'frontend' })
    fetchSkills()
    onDataChanged()
  }

  const handleDeleteSkill = async (id: string) => {
    await fetch(`/api/portfolio/skills?id=${id}`, { method: 'DELETE' })
    fetchSkills()
    onDataChanged()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  const categories = ['frontend', 'backend', 'tools', 'other']

  return (
    <div className="space-y-4">
      {/* Add New Skill */}
      <Card>
        <CardContent className="p-3 space-y-3">
          <div className="flex gap-2">
            <Input
              value={newSkill.icon}
              onChange={(e) => setNewSkill({ ...newSkill, icon: e.target.value })}
              className="w-14 text-center rounded-lg text-sm p-1"
              placeholder="📘"
            />
            <Input
              value={newSkill.name}
              onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
              className="flex-1 rounded-lg text-sm"
              placeholder="Nama skill..."
              onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
            />
            <select
              value={newSkill.category}
              onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value })}
              className="rounded-lg border bg-background text-sm px-2 py-1"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <Button size="sm" className="w-full gap-1.5" onClick={handleAddSkill}>
            <Plus className="h-3.5 w-3.5" />
            Tambah Skill
          </Button>
        </CardContent>
      </Card>

      {/* Skill List by Category */}
      {categories.map((category) => {
        const categorySkills = skills.filter((s) => s.category === category)
        if (categorySkills.length === 0) return null

        return (
          <div key={category}>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
              {category}
            </h4>
            <div className="space-y-1">
              {categorySkills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-2 p-2 rounded-lg border bg-card group hover:border-primary/30 transition-colors"
                >
                  <span className="text-sm">{skill.icon}</span>
                  <span className="text-sm flex-1">{skill.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
                    onClick={() => skill.id && handleDeleteSkill(skill.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ==========================================
// Stats Tab
// ==========================================
function StatsTab({ onDataChanged }: { onDataChanged: () => void }) {
  const [stats, setStats] = useState<StatData[]>([])
  const [newStat, setNewStat] = useState({ label: '', value: '' })
  const [loading, setLoading] = useState(true)

  const fetchStats = async () => {
    const res = await fetch('/api/portfolio/stats')
    const data = await res.json()
    setStats(data)
    setLoading(false)
  }

  useEffect(() => {
    fetch('/api/portfolio/stats')
      .then((r) => r.json())
      .then((data) => {
        setStats(data)
        setLoading(false)
      })
  }, [])

  const handleAddStat = async () => {
    if (!newStat.label.trim() || !newStat.value.trim()) return
    await fetch('/api/portfolio/stats', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newStat),
    })
    setNewStat({ label: '', value: '' })
    fetchStats()
    onDataChanged()
  }

  const handleDeleteStat = async (id: string) => {
    await fetch(`/api/portfolio/stats?id=${id}`, { method: 'DELETE' })
    fetchStats()
    onDataChanged()
  }

  const handleUpdateStat = async (stat: StatData) => {
    await fetch('/api/portfolio/stats', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stat),
    })
    fetchStats()
    onDataChanged()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Add New Stat */}
      <Card>
        <CardContent className="p-3 space-y-3">
          <div className="flex gap-2">
            <Input
              value={newStat.value}
              onChange={(e) => setNewStat({ ...newStat, value: e.target.value })}
              className="w-20 rounded-lg text-sm text-center"
              placeholder="5+"
            />
            <Input
              value={newStat.label}
              onChange={(e) => setNewStat({ ...newStat, label: e.target.value })}
              className="flex-1 rounded-lg text-sm"
              placeholder="Label statistik..."
              onKeyDown={(e) => e.key === 'Enter' && handleAddStat()}
            />
          </div>
          <Button size="sm" className="w-full gap-1.5" onClick={handleAddStat}>
            <Plus className="h-3.5 w-3.5" />
            Tambah Statistik
          </Button>
        </CardContent>
      </Card>

      {/* Stats List */}
      <div className="space-y-2">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex items-center gap-2 p-3 rounded-lg border bg-card group hover:border-primary/30 transition-colors"
          >
            <span className="text-lg font-bold bg-gradient-to-r from-orange-500 to-teal-500 bg-clip-text text-transparent w-12 text-center">
              {stat.value}
            </span>
            <span className="text-sm flex-1">{stat.label}</span>
            <Button
              variant="ghost"
              size="sm"
              className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
              onClick={() => stat.id && handleDeleteStat(stat.id)}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==========================================
// Admin Panel (Main Component)
// ==========================================
export function AdminPanel({ open, onOpenChange, onDataChanged }: AdminPanelProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-lg p-0 flex flex-col">
        <SheetHeader className="px-4 pt-4 pb-2">
          <SheetTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5" />
            Admin Panel
          </SheetTitle>
          <SheetDescription>
            Kelola semua konten website Anda dari sini
          </SheetDescription>
        </SheetHeader>

        <Tabs defaultValue="profile" className="flex-1 flex flex-col overflow-hidden">
          <div className="px-4">
            <TabsList className="w-full">
              <TabsTrigger value="profile" className="gap-1 text-xs">
                <User className="h-3.5 w-3.5" />
                Profil
              </TabsTrigger>
              <TabsTrigger value="projects" className="gap-1 text-xs">
                <FolderKanban className="h-3.5 w-3.5" />
                Project
              </TabsTrigger>
              <TabsTrigger value="skills" className="gap-1 text-xs">
                <Wrench className="h-3.5 w-3.5" />
                Skills
              </TabsTrigger>
              <TabsTrigger value="stats" className="gap-1 text-xs">
                <BarChart3 className="h-3.5 w-3.5" />
                Stats
              </TabsTrigger>
            </TabsList>
          </div>

          <ScrollArea className="flex-1 px-4">
            <TabsContent value="profile" className="mt-4 pb-4">
              <PersonalInfoTab />
            </TabsContent>
            <TabsContent value="projects" className="mt-4 pb-4">
              <ProjectsTab onDataChanged={onDataChanged} />
            </TabsContent>
            <TabsContent value="skills" className="mt-4 pb-4">
              <SkillsTab onDataChanged={onDataChanged} />
            </TabsContent>
            <TabsContent value="stats" className="mt-4 pb-4">
              <StatsTab onDataChanged={onDataChanged} />
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
