import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { NextResponse } from 'next/server'

/**
 * Check if the current request is from an authenticated admin user.
 * Returns the session if authenticated, or a 401 response if not.
 */
export async function requireAuth() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Tidak terautentikasi. Silakan login terlebih dahulu.' }, { status: 401 })
  }

  return null // null means authenticated, no error
}
