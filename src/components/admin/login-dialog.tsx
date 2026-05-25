'use client'

import { useState } from 'react'
import { Loader2, LogIn, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

interface LoginDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onLoginSuccess: () => void
}

export function LoginDialog({ open, onOpenChange, onLoginSuccess }: LoginDialogProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogging, setIsLogging] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLogging(true)

    try {
      const res = await fetch('/api/auth/callback/credentials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      if (res.ok) {
        // Verify session was created
        const sessionRes = await fetch('/api/auth/session-check')
        const sessionData = await sessionRes.json()

        if (sessionData.authenticated) {
          setEmail('')
          setPassword('')
          onLoginSuccess()
          onOpenChange(false)
        } else {
          setError('Login gagal. Silakan coba lagi.')
        }
      } else {
        setError('Email atau password salah')
      }
    } catch {
      setError('Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setIsLogging(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            Login Admin
          </DialogTitle>
          <DialogDescription>
            Masuk untuk mengakses panel admin dan mengelola konten website Anda.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="text-sm font-medium mb-1.5 block">
              Email
            </label>
            <Input
              id="login-email"
              type="email"
              placeholder="admin@portfolio.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="rounded-lg"
              autoComplete="email"
            />
          </div>
          <div>
            <label htmlFor="login-password" className="text-sm font-medium mb-1.5 block">
              Password
            </label>
            <Input
              id="login-password"
              type="password"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="rounded-lg"
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="text-sm text-destructive font-medium text-center bg-destructive/10 p-2 rounded-lg">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full gap-2" disabled={isLogging}>
            {isLogging ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                Masuk
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
