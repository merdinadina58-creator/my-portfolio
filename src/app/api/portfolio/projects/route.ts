import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

// GET /api/portfolio/projects
export async function GET() {
  try {
    const projects = await db.project.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(projects)
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 })
  }
}

// POST /api/portfolio/projects — Create a new project — Requires Auth
export async function POST(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()
    const maxOrder = await db.project.aggregate({ _max: { order: true } })

    const project = await db.project.create({
      data: {
        title: body.title,
        description: body.description,
        longDescription: body.longDescription || '',
        techStack: Array.isArray(body.techStack) ? body.techStack.join(',') : body.techStack || '',
        imageUrl: body.imageUrl || '',
        liveUrl: body.liveUrl || '',
        githubUrl: body.githubUrl || '',
        featured: body.featured || false,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Failed to create project:', error)
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 })
  }
}

// PUT /api/portfolio/projects — Update a project (expects id in body) — Requires Auth
export async function PUT(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()

    const project = await db.project.update({
      where: { id: body.id },
      data: {
        title: body.title,
        description: body.description,
        longDescription: body.longDescription,
        techStack: Array.isArray(body.techStack) ? body.techStack.join(',') : body.techStack,
        imageUrl: body.imageUrl,
        liveUrl: body.liveUrl,
        githubUrl: body.githubUrl,
        featured: body.featured,
        order: body.order,
      },
    })

    return NextResponse.json(project)
  } catch (error) {
    console.error('Failed to update project:', error)
    return NextResponse.json({ error: 'Failed to update project' }, { status: 500 })
  }
}
