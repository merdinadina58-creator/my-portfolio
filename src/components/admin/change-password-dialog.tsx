'use client'

import { useState } from 'react'
import { KeyRound, Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'

interface ChangePasswordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChangePasswordDialog({ open, onOpenChange }: ChangePasswordDialogProps) {
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (newPassword !== confirmPassword) {
      setError('Password baru tidak cocok')
      return
    }

    if (newPassword.length < 6) {
      setError('Password baru minimal 6 karakter')
      return
    }

    setIsSaving(true)

    try {
      const res = await fetch('/api/portfolio/change-password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      const data = await res.json()

      if (res.ok) {
        setSuccess(true)
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
        setTimeout(() => {
          setSuccess(false)
          onOpenChange(false)
        }, 2000)
      } else {
        setError(data.error || 'Gagal mengubah password')
      }
    } catch {
      setError('Terjadi kesalahan')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-primary" />
            Ubah Password
          </DialogTitle>
          <DialogDescription>
            Ubah password akun admin Anda untuk keamanan.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Password Saat Ini</label>
            <Input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="rounded-lg"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Password Baru</label>
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="rounded-lg"
              minLength={6}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Konfirmasi Password Baru</label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="rounded-lg"
              minLength={6}
            />
          </div>

          {error && (
            <div className="text-sm text-destructive font-medium text-center bg-destructive/10 p-2 rounded-lg">
              {error}
            </div>
          )}

          {success && (
            <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium text-center bg-emerald-500/10 p-2 rounded-lg">
              Password berhasil diubah! ✨
            </div>
          )}

          <Button type="submit" className="w-full gap-2" disabled={isSaving || success}>
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : success ? (
              <>
                <Check className="h-4 w-4" />
                Berhasil!
              </>
            ) : (
              <>
                <KeyRound className="h-4 w-4" />
                Ubah Password
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
