import { motion } from 'framer-motion'

const statements = [
  {
    label: 'Signal Layer',
    title: 'Context-rich intelligence for every payment decision.',
    body: 'Combine network heuristics, behavioral biometrics, and treasury data to generate living risk scores.',
  },
  {
    label: 'Workflow Engine',
    title: 'Composable automations ship faster than legacy playbooks.',
    body: 'Drag, version, and deploy payout, lending, and compliance flows without waiting on multi-sprint queues.',
  },
  {
    label: 'Trust Console',
    title: 'Live transparency for CFOs, PMs, and ops squads.',
    body: 'Curate zero-latency status boards, anomaly alerts, and auditor-friendly timelines with one click.',
  },
]

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
}

const cardMotion = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
}

const textReveal = {
  hidden: { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
  visible: {
    clipPath: 'inset(0 0 0% 0)',
    opacity: 1,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

export const TextReveal = () => {
  return (
    <section className="py-16">
      <div className="flex flex-col gap-3 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-brand-accent">Narratives that unfold</p>
        <motion.h2
          className="font-display text-3xl text-white sm:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          Text reveal boxes that dramatize value moments.
        </motion.h2>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        className="mt-10 grid gap-6 md:grid-cols-3"
      >
        {statements.map((item) => (
          <motion.div
            key={item.label}
            variants={cardMotion}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 text-left backdrop-blur"
            whileHover={{ y: -6 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          >
            <div className="pointer-events-none absolute inset-px rounded-[1.35rem] border border-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <p className="text-xs uppercase tracking-[0.4em] text-slate-400">{item.label}</p>
            <motion.p variants={textReveal} className="mt-4 font-display text-xl text-white">
              {item.title}
            </motion.p>
            <motion.p variants={textReveal} className="mt-3 text-sm leading-relaxed text-slate-300">
              {item.body}
            </motion.p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

