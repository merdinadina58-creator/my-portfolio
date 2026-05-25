import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

// GET /api/portfolio/skills
export async function GET() {
  try {
    const skills = await db.skill.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(skills)
  } catch (error) {
    console.error('Failed to fetch skills:', error)
    return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 })
  }
}

// POST /api/portfolio/skills — Create a new skill — Requires Auth
export async function POST(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()
    const maxOrder = await db.skill.aggregate({ _max: { order: true } })

    const skill = await db.skill.create({
      data: {
        name: body.name,
        icon: body.icon || '📘',
        category: body.category || 'frontend',
        order: (maxOrder._max.order ?? -1) + 1,
      },
    })

    return NextResponse.json(skill)
  } catch (error) {
    console.error('Failed to create skill:', error)
    return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 })
  }
}

// PUT /api/portfolio/skills — Update a skill — Requires Auth
export async function PUT(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()

    const skill = await db.skill.update({
      where: { id: body.id },
      data: {
        name: body.name,
        icon: body.icon,
        category: body.category,
        order: body.order,
      },
    })

    return NextResponse.json(skill)
  } catch (error) {
    console.error('Failed to update skill:', error)
    return NextResponse.json({ error: 'Failed to update skill' }, { status: 500 })
  }
}

// DELETE /api/portfolio/skills — Delete a skill — Requires Auth
export async function DELETE(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Skill ID is required' }, { status: 400 })
    }

    await db.skill.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete skill:', error)
    return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 })
  }
}
