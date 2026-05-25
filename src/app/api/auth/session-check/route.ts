import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (session?.user) {
      return NextResponse.json({
        authenticated: true,
        user: {
          email: session.user.email,
          name: session.user.name,
        },
      })
    }

    return NextResponse.json({ authenticated: false, user: null })
  } catch (error) {
    console.error('Session check error:', error)
    return NextResponse.json({ authenticated: false, user: null })
  }
}
