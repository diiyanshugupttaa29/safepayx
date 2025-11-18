import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const CODE_TEMPLATE = `curl -X POST https://api.safepayx.com/v1/orders
-u [YOUR_KEY_ID]:[YOUR_KEY_SECRET]
-H 'content-type:application/json'
-d '{
  "amount": 500,
  "currency": "INR",
  "receipt": "qwsaq1",
  "partial_payment": true,
  "first_payment_min_amount": 230
}'`

const TYPING_SPEED = 22
const PAUSE_BETWEEN_LOOPS = 2200

export const TryItPanel = () => {
  const [renderedCode, setRenderedCode] = useState('')
  const [isTyping, setIsTyping] = useState(true)
  const textRef = useRef(CODE_TEMPLATE)
  const loopTimeout = useRef(null)

  useEffect(() => {
    const text = textRef.current
    let index = 0

    const type = () => {
      setIsTyping(true)
      if (index <= text.length) {
        setRenderedCode(text.slice(0, index))
        index += 1
        loopTimeout.current = setTimeout(type, TYPING_SPEED)
      } else {
        setIsTyping(false)
        loopTimeout.current = setTimeout(() => {
          index = 0
          setRenderedCode('')
          type()
        }, PAUSE_BETWEEN_LOOPS)
      }
    }

    type()

    return () => {
      if (loopTimeout.current) {
        clearTimeout(loopTimeout.current)
      }
    }
  }, [])

  const lines = useMemo(() => renderedCode.split('\n'), [renderedCode])

  return (
    <section className="rounded-[2.75rem] border border-white/10 bg-gradient-to-br from-slate-900/60 to-slate-900/20 px-8 py-10 text-white shadow-[0_40px_120px_rgba(5,8,22,0.65)] backdrop-blur-xl">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-accent">Try it out</p>
          <h3 className="font-display text-4xl leading-snug text-white sm:text-5xl">Drop in a call. Watch SafePay X respond instantly.</h3>
          <p className="text-lg text-slate-300">
            Autocomplete-ready snippets in curl, Node, Python, and more. Test the network in seconds, then switch back to building remarkable flows.
          </p>
          <button className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-brand-accent hover:text-brand-accent">
            Explore docs <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <motion.div
          className="relative rounded-[2rem] border border-white/10 bg-[#06182B] p-6 text-left shadow-[0_25px_70px_rgba(2,6,23,0.9)]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm font-semibold text-white/80">
              <span className="rounded-full border border-white/20 px-3 py-1">curl</span>
              <span className="text-white/40">change language</span>
            </div>
            <div className="flex items-center gap-3 text-white/60">
              <span className="h-5 w-5 rounded-full border border-white/15" />
              <span className="h-5 w-5 rounded-full border border-white/15" />
            </div>
          </div>

          <pre className="code-drip overflow-hidden rounded-xl bg-[#081C31] p-5 font-mono text-[15px] leading-relaxed text-[#B4D3FF]">
            {lines.map((line, idx) => (
              <span key={`${line}-${idx}`} className="block whitespace-pre">
                {line}
                {isTyping && idx === lines.length - 1 ? <span className="ml-1 inline-block w-2 animate-pulse rounded-sm bg-brand-accent" /> : null}
              </span>
            ))}
          </pre>

          <div className="pointer-events-none absolute inset-x-8 bottom-6 flex items-center justify-between text-xs uppercase tracking-[0.35em] text-slate-500">
            <span>api.safepayx.com</span>
            <span>Live sandbox</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

