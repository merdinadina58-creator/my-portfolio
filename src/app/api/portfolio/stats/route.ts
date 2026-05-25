import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

// GET /api/portfolio/stats
export async function GET() {
  try {
    const stats = await db.stat.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(stats)
  } catch (error) {
    console.error('Failed to fetch stats:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}

// POST /api/portfolio/stats — Create a new stat — Requires Auth
export async function POST(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()
    const maxOrder = await db.stat.aggregate({ _max: { order: true } })

    const stat = await db.stat.create({
      data: {
        label: body.label,
        value: body.value,
        order: (maxOrder._max.order ?? -1) + 1,
      },
    })

    return NextResponse.json(stat)
  } catch (error) {
    console.error('Failed to create stat:', error)
    return NextResponse.json({ error: 'Failed to create stat' }, { status: 500 })
  }
}

// PUT /api/portfolio/stats — Update a stat — Requires Auth
export async function PUT(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()

    const stat = await db.stat.update({
      where: { id: body.id },
      data: {
        label: body.label,
        value: body.value,
        order: body.order,
      },
    })

    return NextResponse.json(stat)
  } catch (error) {
    console.error('Failed to update stat:', error)
    return NextResponse.json({ error: 'Failed to update stat' }, { status: 500 })
  }
}

// DELETE /api/portfolio/stats — Delete a stat — Requires Auth
export async function DELETE(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'Stat ID is required' }, { status: 400 })
    }

    await db.stat.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to delete stat:', error)
    return NextResponse.json({ error: 'Failed to delete stat' }, { status: 500 })
  }
}
