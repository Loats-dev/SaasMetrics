import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3, CreditCard, Settings, ArrowRight, Zap, CheckCircle2, X } from 'lucide-react'

const steps = [
  {
    icon: <Zap size={28} className="text-purple-400" />,
    title: 'Welcome to SaasMetrics 🎉',
    description: 'The analytics platform that gives your B2B SaaS the data edge. Let\'s take a quick look around.',
    highlight: null,
  },
  {
    icon: <BarChart3 size={28} className="text-cyan-400" />,
    title: 'Real-Time Analytics',
    description: 'Track visits, conversions, revenue, and churn in real time. Switch between 7, 30, and 90-day views. Export any dataset as CSV instantly.',
    highlight: 'Head to Analytics → to explore your charts.',
  },
  {
    icon: <CreditCard size={28} className="text-purple-400" />,
    title: 'Flexible Plans',
    description: 'Start free, scale as you grow. Upgrade or downgrade any time — changes take effect immediately, no waiting.',
    highlight: 'Check Subscription → to see plan details.',
  },
  {
    icon: <Settings size={28} className="text-cyan-400" />,
    title: 'Fully Customizable',
    description: 'Update your profile, change your password, configure notifications, and manage your account — all in one place.',
    highlight: 'Visit Settings → to personalize your experience.',
  },
  {
    icon: <CheckCircle2 size={28} className="text-green-400" />,
    title: "You're all set!",
    description: "Your dashboard is ready with 30 days of data pre-loaded. Explore, export, and make data-driven decisions with confidence.",
    highlight: null,
  },
]

interface OnboardingModalProps {
  onClose: () => void
}

export function OnboardingModal({ onClose }: OnboardingModalProps) {
  const [step, setStep] = useState(0)
  const current = steps[step]
  const isLast = step === steps.length - 1

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
        onClick={e => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="glass-card-static w-full max-w-md p-8 relative"
          style={{
            background: 'rgba(20,23,34,0.98)',
            border: '1px solid rgba(124,58,237,0.3)',
            boxShadow: '0 0 60px rgba(124,58,237,0.2)',
          }}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>

          {/* Progress dots */}
          <div className="flex gap-1.5 mb-8">
            {steps.map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === step ? '24px' : '8px',
                  background: i <= step ? '#7c3aed' : 'rgba(255,255,255,0.1)',
                }}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              {/* Icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}
              >
                {current.icon}
              </div>

              <h2 className="text-2xl font-bold text-white font-heading mb-3">{current.title}</h2>
              <p className="text-gray-400 leading-relaxed mb-4">{current.description}</p>

              {current.highlight && (
                <div
                  className="px-4 py-3 rounded-lg text-sm text-purple-300"
                  style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
                >
                  💡 {current.highlight}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-8">
            <button
              onClick={onClose}
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Skip tour
            </button>
            <button
              onClick={isLast ? onClose : () => setStep(s => s + 1)}
              className="btn-primary"
            >
              {isLast ? 'Get Started' : 'Next'}
              {!isLast && <ArrowRight size={16} />}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
