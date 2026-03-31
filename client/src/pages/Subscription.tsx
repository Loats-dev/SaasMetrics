import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Zap, Crown, Building2, Loader2, Calendar, CreditCard } from 'lucide-react'
import { api } from '../lib/api'
import { useToast } from '../components/Toast'

const plans = [
  {
    id: 'free' as const,
    name: 'Free',
    monthlyPrice: 0,
    icon: Zap,
    iconColor: '#9ca3af',
    gradFrom: '#374151',
    gradTo: '#1f2937',
    features: [
      { text: '1 user seat', included: true },
      { text: 'Basic analytics dashboard', included: true },
      { text: '7-day data history', included: true },
      { text: 'Email support', included: true },
      { text: 'CSV exports', included: false },
      { text: 'API access', included: false },
    ],
    cta: 'Current plan / Downgrade',
    description: 'For solo founders just getting started',
  },
  {
    id: 'pro' as const,
    name: 'Pro',
    monthlyPrice: 49,
    icon: Crown,
    iconColor: '#a78bfa',
    gradFrom: '#7c3aed',
    gradTo: '#6d28d9',
    features: [
      { text: '10 user seats', included: true },
      { text: 'Advanced analytics', included: true },
      { text: '90-day data history', included: true },
      { text: 'Priority support', included: true },
      { text: 'CSV exports', included: true },
      { text: 'API access', included: false },
    ],
    cta: 'Upgrade to Pro',
    description: 'For growing SaaS teams',
    popular: true,
  },
  {
    id: 'business' as const,
    name: 'Business',
    monthlyPrice: 149,
    icon: Building2,
    iconColor: '#67e8f9',
    gradFrom: '#0891b2',
    gradTo: '#0e7490',
    features: [
      { text: 'Unlimited user seats', included: true },
      { text: 'Custom reports', included: true },
      { text: 'Unlimited data history', included: true },
      { text: 'Dedicated CSM', included: true },
      { text: 'CSV exports', included: true },
      { text: 'Full API access', included: true },
    ],
    cta: 'Upgrade to Business',
    description: 'For scaling organizations',
  },
]

export function Subscription() {
  const [annual, setAnnual] = useState(false)
  const queryClient = useQueryClient()
  const { toast } = useToast()

  const { data: subscription, isLoading } = useQuery({
    queryKey: ['subscription'],
    queryFn: api.getSubscription,
  })

  const { mutate: updatePlan, isPending, variables: pendingPlan } = useMutation({
    mutationFn: (plan: string) => api.updateSubscription(plan),
    onSuccess: (_, plan) => {
      queryClient.invalidateQueries({ queryKey: ['subscription'] })
      toast(`Switched to ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan`, 'success')
    },
    onError: () => toast('Failed to update plan', 'error'),
  })

  const currentPlan = subscription?.plan || 'free'
  const discount = annual ? 0.8 : 1

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-extrabold text-white font-heading">Subscription</h1>
        <p className="text-gray-500 mt-1 text-sm">Manage your plan and billing preferences</p>
      </motion.div>

      {/* Current plan status */}
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ border: '1px solid rgba(124,58,237,0.25)', boxShadow: '0 0 40px rgba(124,58,237,0.06)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.15))', border: '1px solid rgba(124,58,237,0.3)' }}>
              <CreditCard size={22} className="text-purple-400" />
            </div>
            <div>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">Active Plan</p>
              <p className="text-2xl font-extrabold text-white font-heading capitalize">{currentPlan}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {subscription?.currentPeriodEnd && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Calendar size={14} />
                Renews {new Date(subscription.currentPeriodEnd).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            )}
            <div className="px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(34,197,94,0.12)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.2)' }}>
              ● Active
            </div>
          </div>
        </motion.div>
      )}

      {/* Annual/Monthly toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex items-center justify-center gap-4 mb-10"
      >
        <span className={`text-sm font-medium transition-colors ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
        <button
          onClick={() => setAnnual(!annual)}
          className="relative w-12 h-6 rounded-full transition-all"
          style={{ background: annual ? '#7c3aed' : 'rgba(255,255,255,0.1)' }}
        >
          <motion.div
            animate={{ x: annual ? 24 : 2 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
          />
        </button>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium transition-colors ${annual ? 'text-white' : 'text-gray-500'}`}>Annual</span>
          <AnimatePresence>
            {annual && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.8, x: -10 }}
                className="px-2 py-0.5 rounded-full text-xs font-bold text-green-400"
                style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.2)' }}
              >
                Save 20%
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((plan, i) => {
          const Icon = plan.icon
          const isCurrent = currentPlan === plan.id
          const planIndex = plans.findIndex(p => p.id === plan.id)
          const currentIndex = plans.findIndex(p => p.id === currentPlan)
          const isUpgrade = planIndex > currentIndex
          const isLoading = isPending && pendingPlan === plan.id

          const price = plan.monthlyPrice === 0
            ? 0
            : annual
            ? Math.round(plan.monthlyPrice * discount)
            : plan.monthlyPrice

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4 }}
              className="glass-card p-7 relative flex flex-col"
              style={{
                border: isCurrent
                  ? `1px solid rgba(124,58,237,0.4)`
                  : plan.popular
                  ? `1px solid rgba(124,58,237,0.25)`
                  : undefined,
                boxShadow: isCurrent ? '0 0 40px rgba(124,58,237,0.12)' : undefined,
              }}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
                  ⭐ Most Popular
                </div>
              )}

              {isCurrent && !plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'rgba(34,197,94,0.8)' }}>
                  ✓ Current Plan
                </div>
              )}

              {/* Icon + name */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ background: `linear-gradient(135deg, ${plan.gradFrom}30, ${plan.gradTo}20)`, border: `1px solid ${plan.gradFrom}40` }}>
                  <Icon size={21} style={{ color: plan.iconColor }} />
                </div>
                <div>
                  <h3 className="text-white font-bold font-heading text-xl leading-tight">{plan.name}</h3>
                  <p className="text-gray-500 text-xs mt-0.5">{plan.description}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-white font-heading leading-none">${price}</span>
                  <span className="text-gray-500 text-sm mb-1">/mo</span>
                </div>
                {annual && plan.monthlyPrice > 0 && (
                  <p className="text-green-400 text-xs mt-1">
                    ${plan.monthlyPrice * 12 * discount}/yr · saves ${plan.monthlyPrice * 12 * 0.2}/yr
                  </p>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-7 flex-1">
                {plan.features.map(f => (
                  <li key={f.text}
                    className={`flex items-start gap-2.5 text-sm ${f.included ? 'text-gray-300' : 'text-gray-600'}`}>
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      f.included ? 'bg-green-400/15' : 'bg-gray-800'
                    }`}>
                      {f.included
                        ? <Check size={10} className="text-green-400" />
                        : <span className="text-gray-600 text-xs leading-none">–</span>
                      }
                    </div>
                    {f.text}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => !isCurrent && !isPending && updatePlan(plan.id)}
                disabled={isCurrent || isPending}
                className="w-full py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
                style={
                  isCurrent ? { background: 'rgba(34,197,94,0.1)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.2)', cursor: 'default' } :
                  isUpgrade ? { background: `linear-gradient(135deg, ${plan.gradFrom}, ${plan.gradTo})`, color: 'white', boxShadow: `0 8px 24px ${plan.gradFrom}40` } :
                  { background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.08)' }
                }
              >
                {isLoading && <Loader2 size={14} className="animate-spin" />}
                {isCurrent ? '✓ Current Plan' : plan.cta}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Money-back guarantee */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center text-gray-600 text-sm mt-8"
      >
        🔒 All plans include a 14-day money-back guarantee · No questions asked
      </motion.p>
    </div>
  )
}
