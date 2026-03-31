import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { User as UserIcon, Lock, Bell, Trash2, Save, Loader2, X, ShieldAlert } from 'lucide-react'
import { api, User } from '../lib/api'
import { useToast } from '../components/Toast'

interface SettingsProps {
  user: User
  onUpdate: (user: User) => void
  onLogout: () => void
}

type NotifKey = 'weeklyReport' | 'revenueAlerts' | 'newSignups' | 'planChanges'
const defaultNotifs: Record<NotifKey, boolean> = {
  weeklyReport: true,
  revenueAlerts: true,
  newSignups: false,
  planChanges: true,
}

export function Settings({ user, onUpdate, onLogout }: SettingsProps) {
  const { toast } = useToast()
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [currentPw, setCurrentPw] = useState('')
  const [newPw, setNewPw] = useState('')
  const [confirmPw, setConfirmPw] = useState('')
  const [notifs, setNotifs] = useState<Record<NotifKey, boolean>>(() => {
    try { return { ...defaultNotifs, ...JSON.parse(localStorage.getItem('notif_prefs') || '{}') } }
    catch { return defaultNotifs }
  })
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState('')

  const { mutate: updateProfile, isPending: profilePending } = useMutation({
    mutationFn: () => api.updateMe({ name, email }),
    onSuccess: (updated) => {
      onUpdate(updated)
      toast('Profile updated successfully', 'success')
    },
    onError: (e: Error) => toast(e.message, 'error'),
  })

  const { mutate: changePassword, isPending: pwPending } = useMutation({
    mutationFn: () => api.updateMe({ currentPassword: currentPw, newPassword: newPw }),
    onSuccess: () => {
      setCurrentPw(''); setNewPw(''); setConfirmPw('')
      toast('Password changed successfully', 'success')
    },
    onError: (e: Error) => toast(e.message, 'error'),
  })

  const { mutate: deleteAccount, isPending: deletePending } = useMutation({
    mutationFn: api.deleteMe,
    onSuccess: () => { toast('Account deleted', 'info'); onLogout() },
    onError: () => toast('Failed to delete account', 'error'),
  })

  const saveNotifs = (key: NotifKey, val: boolean) => {
    const updated = { ...notifs, [key]: val }
    setNotifs(updated)
    localStorage.setItem('notif_prefs', JSON.stringify(updated))
    toast(`Notification ${val ? 'enabled' : 'disabled'}`, 'success')
  }

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPw !== confirmPw) { toast('Passwords do not match', 'error'); return }
    if (newPw.length < 6) { toast('Password must be at least 6 characters', 'error'); return }
    changePassword()
  }

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold text-white font-heading">Settings</h1>
        <p className="text-gray-500 mt-1 text-sm">Manage your account and preferences</p>
      </motion.div>

      <div className="max-w-2xl space-y-6">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.2)' }}>
              <UserIcon size={18} className="text-purple-400" />
            </div>
            <h2 className="text-white font-bold font-heading text-lg">Profile</h2>
          </div>

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white font-semibold">{user.name}</p>
              <p className="text-gray-500 text-sm capitalize">{user.role} · Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'recently'}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-1.5">Full Name</label>
              <input className="input-field" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div>
              <label className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-1.5">Email Address</label>
              <input className="input-field" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <button
              onClick={() => updateProfile()}
              disabled={profilePending || (name === user.name && email === user.email)}
              className="btn-primary text-sm py-2.5"
            >
              {profilePending ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              Save Changes
            </button>
          </div>
        </motion.div>

        {/* Password */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
          className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(6,182,212,0.12)', border: '1px solid rgba(6,182,212,0.2)' }}>
              <Lock size={18} className="text-cyan-400" />
            </div>
            <h2 className="text-white font-bold font-heading text-lg">Change Password</h2>
          </div>
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-1.5">Current Password</label>
              <input className="input-field" type="password" value={currentPw} onChange={e => setCurrentPw(e.target.value)} placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-1.5">New Password</label>
              <input className="input-field" type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 font-medium uppercase tracking-wider mb-1.5">Confirm New Password</label>
              <input className="input-field" type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="••••••••" />
              {newPw && confirmPw && newPw !== confirmPw && (
                <p className="text-red-400 text-xs mt-1">Passwords don't match</p>
              )}
            </div>
            <button type="submit" disabled={pwPending || !currentPw || !newPw} className="btn-primary text-sm py-2.5">
              {pwPending ? <Loader2 size={14} className="animate-spin" /> : <Lock size={14} />}
              Update Password
            </button>
          </form>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(249,115,22,0.12)', border: '1px solid rgba(249,115,22,0.2)' }}>
              <Bell size={18} className="text-orange-400" />
            </div>
            <h2 className="text-white font-bold font-heading text-lg">Notifications</h2>
          </div>
          <div className="space-y-4">
            {([
              { key: 'weeklyReport' as const, label: 'Weekly Report', desc: 'Summary of your key metrics every Monday' },
              { key: 'revenueAlerts' as const, label: 'Revenue Alerts', desc: 'Get notified on significant revenue changes' },
              { key: 'newSignups' as const, label: 'New Signups', desc: 'Email when a new user creates an account' },
              { key: 'planChanges' as const, label: 'Plan Changes', desc: 'Notify on subscription upgrades/downgrades' },
            ]).map(n => (
              <div key={n.key} className="flex items-center justify-between py-1">
                <div>
                  <p className="text-white text-sm font-medium">{n.label}</p>
                  <p className="text-gray-500 text-xs">{n.desc}</p>
                </div>
                <button
                  onClick={() => saveNotifs(n.key, !notifs[n.key])}
                  className="relative w-11 h-6 rounded-full transition-all shrink-0"
                  style={{ background: notifs[n.key] ? '#7c3aed' : 'rgba(255,255,255,0.1)' }}
                >
                  <motion.div
                    animate={{ x: notifs[n.key] ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                  />
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Danger zone */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="glass-card p-6"
          style={{ border: '1px solid rgba(239,68,68,0.2)' }}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
              <ShieldAlert size={18} className="text-red-400" />
            </div>
            <h2 className="text-white font-bold font-heading text-lg">Danger Zone</h2>
          </div>
          <p className="text-gray-500 text-sm mb-4">
            Permanently delete your account and all associated data. This action cannot be undone.
          </p>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-red-400 transition-all"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
          >
            <Trash2 size={14} />
            Delete Account
          </button>
        </motion.div>
      </div>

      {/* Delete confirm modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
            onClick={e => e.target === e.currentTarget && setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card-static w-full max-w-md p-7"
              style={{ background: 'rgba(20,23,34,0.98)', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              <button onClick={() => setShowDeleteModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white">
                <X size={18} />
              </button>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(239,68,68,0.1)' }}>
                <Trash2 size={22} className="text-red-400" />
              </div>
              <h2 className="text-white font-bold font-heading text-xl mb-2">Delete your account?</h2>
              <p className="text-gray-400 text-sm mb-6">
                All your data — analytics, subscriptions, and profile — will be permanently erased. 
                Type <strong className="text-white">DELETE</strong> to confirm.
              </p>
              <input
                className="input-field mb-4"
                placeholder="Type DELETE to confirm"
                value={deleteConfirm}
                onChange={e => setDeleteConfirm(e.target.value)}
              />
              <div className="flex gap-3">
                <button onClick={() => setShowDeleteModal(false)} className="btn-ghost flex-1 justify-center border border-white/10">
                  Cancel
                </button>
                <button
                  onClick={() => deleteAccount()}
                  disabled={deleteConfirm !== 'DELETE' || deletePending}
                  className="flex-1 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                  style={deleteConfirm === 'DELETE'
                    ? { background: '#dc2626', color: 'white' }
                    : { background: 'rgba(239,68,68,0.1)', color: '#9ca3af', cursor: 'not-allowed' }}
                >
                  {deletePending ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                  Delete forever
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
