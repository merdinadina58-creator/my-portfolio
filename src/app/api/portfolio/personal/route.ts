import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { requireAuth } from '@/lib/auth-helpers'

// GET /api/portfolio/personal — Get personal info
export async function GET() {
  try {
    const personalInfo = await db.personalInfo.findFirst()
    return NextResponse.json(personalInfo)
  } catch (error) {
    console.error('Failed to fetch personal info:', error)
    return NextResponse.json({ error: 'Failed to fetch personal info' }, { status: 500 })
  }
}

// PUT /api/portfolio/personal — Update personal info (upsert) — Requires Auth
export async function PUT(request: Request) {
  const authError = await requireAuth()
  if (authError) return authError

  try {
    const body = await request.json()

    const existing = await db.personalInfo.findFirst()

    let personalInfo
    if (existing) {
      personalInfo = await db.personalInfo.update({
        where: { id: existing.id },
        data: {
          name: body.name,
          title: body.title,
          tagline: body.tagline,
          bio: body.bio,
          email: body.email,
          location: body.location,
          avatarUrl: body.avatarUrl,
          heroBgUrl: body.heroBgUrl,
          github: body.github,
          linkedin: body.linkedin,
          twitter: body.twitter,
        },
      })
    } else {
      personalInfo = await db.personalInfo.create({
        data: {
          name: body.name,
          title: body.title,
          tagline: body.tagline,
          bio: body.bio,
          email: body.email,
          location: body.location,
          avatarUrl: body.avatarUrl,
          heroBgUrl: body.heroBgUrl,
          github: body.github,
          linkedin: body.linkedin,
          twitter: body.twitter,
        },
      })
    }

    return NextResponse.json(personalInfo)
  } catch (error) {
    console.error('Failed to update personal info:', error)
    return NextResponse.json({ error: 'Failed to update personal info' }, { status: 500 })
  }
}
