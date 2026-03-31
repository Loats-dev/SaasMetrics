import { Link } from 'wouter'
import { motion } from 'framer-motion'
import {
  Zap, BarChart3, TrendingUp, Shield, Download, Users,
  ArrowRight, Check, Star, ChevronRight
} from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

const features = [
  {
    icon: <BarChart3 size={22} className="text-purple-400" />,
    title: 'Real-Time Analytics',
    description: 'Track visits, conversions, revenue, and churn as it happens. No 24-hour lag, no data dumps.',
    color: 'rgba(124,58,237,0.12)',
    border: 'rgba(124,58,237,0.2)',
  },
  {
    icon: <TrendingUp size={22} className="text-cyan-400" />,
    title: 'Revenue Intelligence',
    description: 'Beautiful revenue charts with trend indicators, sparklines, and period-over-period comparisons.',
    color: 'rgba(6,182,212,0.12)',
    border: 'rgba(6,182,212,0.2)',
  },
  {
    icon: <Download size={22} className="text-green-400" />,
    title: 'One-Click CSV Export',
    description: 'Export any dataset in seconds. Slice by 7, 30, or 90 days. Share with your board instantly.',
    color: 'rgba(34,197,94,0.12)',
    border: 'rgba(34,197,94,0.2)',
  },
  {
    icon: <Users size={22} className="text-orange-400" />,
    title: 'Team Management',
    description: 'Multi-user support with role-based access. Admins see everything. Users see what they need.',
    color: 'rgba(249,115,22,0.12)',
    border: 'rgba(249,115,22,0.2)',
  },
  {
    icon: <Shield size={22} className="text-purple-400" />,
    title: 'JWT Auth + Security',
    description: 'Enterprise-grade authentication with JWT tokens. Password hashing, session control, and more.',
    color: 'rgba(124,58,237,0.12)',
    border: 'rgba(124,58,237,0.2)',
  },
  {
    icon: <Zap size={22} className="text-cyan-400" />,
    title: 'Blazing Fast',
    description: 'Built on Vite + React. Sub-100ms page transitions. SQLite for zero-latency local queries.',
    color: 'rgba(6,182,212,0.12)',
    border: 'rgba(6,182,212,0.2)',
  },
]

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    description: 'Get started today',
    features: ['1 user', 'Basic analytics', '7-day history', 'Email support'],
    cta: 'Start Free',
    variant: 'ghost' as const,
  },
  {
    name: 'Pro',
    price: 49,
    description: 'For growing teams',
    features: ['10 users', 'Advanced analytics', '90-day history', 'CSV exports', 'Priority support'],
    cta: 'Start Pro',
    variant: 'primary' as const,
    popular: true,
  },
  {
    name: 'Business',
    price: 149,
    description: 'For large orgs',
    features: ['Unlimited users', 'Custom reports', 'Full history', 'API access', 'Dedicated CSM', 'SLA guarantee'],
    cta: 'Contact Sales',
    variant: 'secondary' as const,
  },
]

const testimonials = [
  { name: 'Sarah Chen', role: 'CEO, Flowtask', text: 'SaasMetrics replaced 3 tools for us. Our board presentations now take minutes instead of hours.', rating: 5 },
  { name: 'Marcus Lee', role: 'Head of Growth, Buildly', text: "The cleanest analytics dashboard I've ever used. Our team actually looks at the data now.", rating: 5 },
  { name: 'Priya Patel', role: 'CTO, Shipfast', text: 'Set up in 10 minutes, ROI in the first week. The CSV export alone saved us hours per month.', rating: 5 },
]

export function Landing() {
  return (
    <div style={{ background: '#0f1117' }} className="min-h-screen">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-4"
        style={{ background: 'rgba(15,17,23,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-white font-heading text-[1.05rem]">SaasMetrics</span>
        </div>
        <nav className="hidden md:flex items-center gap-7">
          {['Features', 'Pricing', 'Testimonials'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="text-gray-400 hover:text-white text-sm font-medium transition-colors">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <button className="btn-ghost text-sm py-2 px-4">Sign in</button>
          </Link>
          <Link href="/login">
            <button className="btn-primary text-sm py-2 px-4">Get Started <ChevronRight size={14} /></button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-36 pb-28 px-6 text-center relative overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.18) 0%, transparent 70%)', filter: 'blur(40px)' }} />
        <div className="absolute top-40 left-1/4 w-[300px] h-[200px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(6,182,212,0.1) 0%, transparent 70%)', filter: 'blur(40px)' }} />

        <motion.div {...fadeUp(0)} className="relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm font-medium"
            style={{ background: 'rgba(124,58,237,0.12)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa' }}>
            <Zap size={13} fill="currentColor" />
            Built for B2B SaaS teams that ship fast
          </div>
        </motion.div>

        <motion.h1 {...fadeUp(0.1)} className="text-5xl lg:text-7xl font-extrabold text-white font-heading leading-[1.05] mb-6 max-w-4xl mx-auto">
          Analytics that actually{' '}
          <span style={{
            background: 'linear-gradient(135deg, #a78bfa, #06b6d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            move the needle
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.2)} className="text-gray-400 text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          SaasMetrics gives your team real-time revenue, conversion, and churn insights — 
          in a dashboard so beautiful, your investors will want a login too.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/login">
            <button className="btn-primary text-base py-3 px-8">
              Start for free — no card needed <ArrowRight size={17} />
            </button>
          </Link>
          <Link href="/login">
            <button className="btn-secondary text-base py-3 px-8">
              View live demo
            </button>
          </Link>
        </motion.div>

        <motion.p {...fadeUp(0.4)} className="text-gray-600 text-sm mt-6">
          admin@saasmetrics.com · password123 · No setup needed
        </motion.p>

        {/* Dashboard preview mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mt-16 max-w-5xl mx-auto relative"
        >
          <div
            className="rounded-2xl overflow-hidden"
            style={{
              background: 'rgba(26,29,39,0.9)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 80px rgba(124,58,237,0.15)',
            }}
          >
            {/* Fake browser chrome */}
            <div className="flex items-center gap-2 px-5 py-3.5" style={{ background: 'rgba(15,17,23,0.8)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 mx-4">
                <div className="bg-white/5 rounded-md px-3 py-1 text-xs text-gray-600 text-center max-w-[260px] mx-auto">
                  localhost:5175
                </div>
              </div>
            </div>
            {/* Dashboard preview */}
            <div className="p-6">
              {/* KPI row */}
              <div className="grid grid-cols-4 gap-3 mb-5">
                {[
                  { label: 'Total Revenue', val: '$84,230', color: '#7c3aed', trend: '+12.4%', up: true },
                  { label: 'Active Users', val: '1,247', color: '#06b6d4', trend: '+8.1%', up: true },
                  { label: 'Conversion', val: '4.28%', color: '#22c55e', trend: '+2.3%', up: true },
                  { label: 'Churn Rate', val: '2.91%', color: '#f97316', trend: '-0.4%', up: false },
                ].map(k => (
                  <div key={k.label} className="rounded-xl p-3.5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="w-6 h-6 rounded-lg" style={{ background: `${k.color}22` }} />
                      <span className="text-xs font-semibold" style={{ color: k.up ? '#22c55e' : '#f97316' }}>{k.trend}</span>
                    </div>
                    <div className="text-xs text-gray-500 mb-0.5">{k.label}</div>
                    <div className="text-lg font-bold text-white font-heading">{k.val}</div>
                  </div>
                ))}
              </div>
              {/* Fake chart */}
              <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-sm font-semibold text-white font-heading">Revenue Over Time</div>
                    <div className="text-xs text-gray-600">Last 30 days</div>
                  </div>
                </div>
                <svg viewBox="0 0 500 100" className="w-full" style={{ height: '90px' }}>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,80 C30,70 50,60 80,55 C110,50 130,65 160,50 C190,35 210,20 240,25 C270,30 290,40 320,30 C350,20 370,15 400,10 C430,5 460,12 500,8 L500,100 L0,100 Z"
                    fill="url(#heroGrad)" />
                  <path d="M0,80 C30,70 50,60 80,55 C110,50 130,65 160,50 C190,35 210,20 240,25 C270,30 290,40 320,30 C350,20 370,15 400,10 C430,5 460,12 500,8"
                    fill="none" stroke="#7c3aed" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
          {/* Glow under mockup */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, rgba(124,58,237,0.3) 0%, transparent 70%)', filter: 'blur(20px)' }} />
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-16">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Everything you need</p>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-white font-heading mb-4">
              Built for modern SaaS teams
            </h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Skip the spreadsheet chaos. Get the metrics that matter, beautifully presented and always up to date.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
                className="glass-card p-6"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: f.color, border: `1px solid ${f.border}` }}>
                  {f.icon}
                </div>
                <h3 className="text-white font-bold font-heading text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 px-6"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(124,58,237,0.04), transparent)' }}>
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Social proof</p>
            <h2 className="text-4xl font-extrabold text-white font-heading">Loved by SaaS teams</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} className="text-yellow-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold leading-tight">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fadeUp(0)} className="text-center mb-14">
            <p className="text-purple-400 text-sm font-semibold uppercase tracking-widest mb-3">Simple pricing</p>
            <h2 className="text-4xl font-extrabold text-white font-heading mb-3">Transparent. No surprises.</h2>
            <p className="text-gray-400">Start free. Scale as you grow. Cancel anytime.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-card p-7 relative flex flex-col"
                style={plan.popular ? { border: '1px solid rgba(124,58,237,0.4)', boxShadow: '0 0 40px rgba(124,58,237,0.12)' } : {}}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
                    Most Popular
                  </div>
                )}
                <h3 className="text-white font-bold font-heading text-xl mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-5">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-white font-heading">${plan.price}</span>
                  <span className="text-gray-500 text-sm">/month</span>
                </div>
                <ul className="space-y-3 mb-7 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <Check size={14} className="text-green-400 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/login">
                  <button className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
                    plan.variant === 'primary' ? 'btn-primary justify-center' :
                    plan.variant === 'secondary' ? 'btn-secondary justify-center' : 'btn-ghost justify-center border border-white/10'
                  }`}>
                    {plan.cta}
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="glass-card p-12 relative overflow-hidden"
            style={{ border: '1px solid rgba(124,58,237,0.25)', boxShadow: '0 0 80px rgba(124,58,237,0.1)' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.15), transparent 60%)' }} />
            <h2 className="text-4xl font-extrabold text-white font-heading mb-4 relative">
              Ready to get serious about your metrics?
            </h2>
            <p className="text-gray-400 text-lg mb-8 relative">
              Join hundreds of SaaS teams already making smarter decisions with SaasMetrics.
            </p>
            <Link href="/login">
              <button className="btn-primary text-base py-3.5 px-10">
                Start your free account <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t py-10 px-6 text-center" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}>
            <Zap size={11} className="text-white" fill="white" />
          </div>
          <span className="font-bold text-white font-heading text-sm">SaasMetrics</span>
        </div>
        <p className="text-gray-600 text-sm">© 2026 SaasMetrics. Built for B2B SaaS teams that mean business.</p>
      </footer>
    </div>
  )
}
