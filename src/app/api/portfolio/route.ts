import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET /api/portfolio — Get all portfolio data
export async function GET() {
  try {
    const [personalInfo, projects, skills, stats] = await Promise.all([
      db.personalInfo.findFirst(),
      db.project.findMany({ orderBy: { order: 'asc' } }),
      db.skill.findMany({ orderBy: { order: 'asc' } }),
      db.stat.findMany({ orderBy: { order: 'asc' } }),
    ])

    return NextResponse.json({
      personalInfo,
      projects,
      skills,
      stats,
    })
  } catch (error) {
    console.error('Failed to fetch portfolio data:', error)
    return NextResponse.json({ error: 'Failed to fetch portfolio data' }, { status: 500 })
  }
}
