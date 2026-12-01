import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'
import { FormEvent, ReactNode, useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, MessageCircle, Phone, Play } from 'lucide-react'
import { AnimatedText, ContactButton, FadeIn, GhostButton, Magnet } from './ui'
import { cfg } from './config'

const NAV = [['Why', '#why'], ['Services', '#build'], ['Process', '#how'], ['Contact', '#contact']]
const RADIUS = 'rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]'
const BIG = { fontSize: 'clamp(3rem,12vw,160px)' }

/* ---------- Hero ---------- */
function ReelPhone() {
  return (
    <div className="aspect-[9/17] w-full rounded-[11%/6%] bg-[#191919] p-[2.4%] shadow-[0_40px_80px_-30px_rgba(255,77,0,0.45)]" style={{ containerType: 'inline-size' }}>
      <div className="relative h-full overflow-hidden rounded-[9%/4.8%] text-white" style={{ background: 'linear-gradient(160deg,#3a2a20,#191919 55%,#FF4D00 150%)' }}>
        <span className="absolute left-[7%] top-[8%] rounded-full bg-white px-[4cqw] py-[1.6cqw] font-semibold text-[#191919]" style={{ fontSize: '4cqw' }}>Link in bio</span>
        <span className="absolute inset-0 m-auto grid h-[18cqw] w-[18cqw] place-items-center rounded-full bg-white/20"><Play className="ml-[1cqw] h-[8cqw] w-[8cqw]" fill="#fff" /></span>
        <div className="absolute bottom-[5%] left-[7%] right-[16%] leading-tight"><b className="block" style={{ fontSize: '5cqw' }}>@drsample</b><span style={{ fontSize: '4.6cqw' }}>3 myths about sunscreen</span></div>
        <div className="absolute bottom-[6%] right-[5%] grid gap-[4cqw] text-center font-semibold" style={{ fontSize: '3.6cqw' }}><span>12K</span><span>340</span></div>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative flex h-svh min-h-[640px] flex-col px-5 sm:px-8 md:px-10" style={{ overflowX: 'clip' }}>
      <FadeIn y={-20}>
        <nav className="mx-auto flex w-full max-w-6xl justify-between pt-6 text-sm font-medium uppercase tracking-wider text-bone md:pt-8 md:text-lg lg:text-[1.25rem]">
          {NAV.map(([l, h]) => <a key={h} href={h} className="transition-opacity duration-200 hover:opacity-70">{l}</a>)}
        </nav>
      </FadeIn>
      <div className="mt-4 w-full overflow-hidden sm:mt-2">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading w-full whitespace-nowrap text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: 'min(24vw,28svh)' }}>
            Anise<span style={{ WebkitTextFillColor: '#FF4D00' }}>.</span>
          </h1>
        </FadeIn>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[168px] z-10 flex justify-center sm:bottom-24 lg:bottom-8">
        <div className="pointer-events-auto w-[min(42vw,23svh)] sm:w-[min(28vw,29svh)] lg:w-[min(21vw,33svh)]">
          <FadeIn delay={0.6} y={30}><Magnet padding={150} strength={3}><ReelPhone /></Magnet></FadeIn>
        </div>
      </div>
      <div className="relative z-20 mx-auto mt-auto flex w-full max-w-6xl flex-col items-start gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8 md:pb-10">
        <FadeIn delay={0.35} y={20} className="max-w-[260px] sm:max-w-[240px] md:max-w-[280px] lg:max-w-[320px]">
          <p className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-brand sm:mb-2 sm:text-xs">For doctors who create medical content</p>
          <p className="font-light uppercase leading-snug tracking-wide text-bone" style={{ fontSize: 'clamp(0.8rem,1.35vw,1.35rem)' }}>Your content gets the attention. Let your website take it further.</p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}><ContactButton label="Build My Website" /></FadeIn>
      </div>
    </section>
  )
}

/* ---------- Marquee ---------- */
const STEPS = ['You post a Reel', 'A viewer discovers you', 'They tap the link in your bio', 'They explore your profile', 'They request a video consultation', 'The enquiry lands in your dashboard']
const FEATS = ['Video consultation booking', 'Custom doctor website', 'Speciality & treatments', 'Appointment requests', 'Callback requests', 'Doctor dashboard']
const TONE = ['bg-[#171717] text-bone', 'bg-brand text-ink', 'bg-paper text-ink']
const Tile = ({ n, t, i }: { n: string; t: string; i: number }) => (
  <div className={`flex h-[170px] w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl p-5 sm:h-[270px] sm:w-[420px] sm:p-7 ${TONE[i % 3]}`}>
    <span className="acc text-xl sm:text-3xl" style={i % 3 === 1 ? { color: '#0C0C0C' } : undefined}>{n}</span>
    <h3 className="text-xl font-semibold uppercase leading-tight tracking-tight sm:text-[2rem]">{t}</h3>
  </div>
)
export function Marquee() {
  const sec = useRef<HTMLElement>(null), a = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const f = () => {
      if (!sec.current || !a.current || !b.current) return
      const top = sec.current.getBoundingClientRect().top + scrollY
      const off = (scrollY - top + innerHeight) * 0.3 - 200
      a.current.style.transform = `translateX(${-a.current.scrollWidth / 3 + off}px)`
      b.current.style.transform = `translateX(${-b.current.scrollWidth / 3 - off}px)`
    }
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f)
    return () => { removeEventListener('scroll', f); removeEventListener('resize', f) }
  }, [])
  const row = (items: string[], pre: string) => [0, 1, 2].flatMap(r => items.map((t, i) => <Tile key={`${r}${i}`} n={`${pre}${i + 1}`} t={t} i={i + (pre === 'S' ? 0 : 1)} />))
  return (
    <section ref={sec} className="bg-ink pb-10 pt-24 sm:pt-32 md:pt-40" aria-label="From Reel to consultation, and what we build">
      <div ref={a} className="flex w-max gap-3" style={{ willChange: 'transform' }}>{row(STEPS, 'S')}</div>
      <div ref={b} className="mt-3 flex w-max gap-3" style={{ willChange: 'transform' }}>{row(FEATS, 'B')}</div>
    </section>
  )
}

/* ---------- About ---------- */
const CORNERS: [string, string, string, string, number, number][] = [
  ['Reel', 'Viewers find you', 'left-[3%] top-[3%] sm:left-[4%] sm:top-[5%]', 'w-[124px] sm:w-[170px] md:w-[210px]', 0.1, -60],
  ['Consultation', 'They request a video call', 'bottom-[4%] left-[3%] sm:bottom-[6%] sm:left-[6%] md:left-[8%]', 'w-[124px] sm:w-[170px] md:w-[210px]', 0.25, -60],
  ['Website', 'They get to know you', 'right-[3%] top-[3%] sm:right-[4%] sm:top-[5%]', 'w-[124px] sm:w-[170px] md:w-[210px]', 0.15, 60],
  ['Dashboard', 'You see every enquiry', 'bottom-[4%] right-[3%] sm:bottom-[6%] sm:right-[6%] md:right-[8%]', 'w-[124px] sm:w-[170px] md:w-[210px]', 0.3, 60],
]
export function About() {
  return (
    <section id="why" className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 pb-48 pt-44 sm:px-8 sm:py-36 md:px-10 md:py-40">
      {CORNERS.map(([t, s, pos, w, d, x]) => (
        <div key={t} className={`absolute ${pos}`}>
          <FadeIn delay={d} x={x} y={0} duration={0.9}>
            <div className={`${w} rounded-2xl border border-white/15 bg-white/[0.06] p-3 backdrop-blur-md sm:p-4`}>
              <b className="flex items-center gap-2 text-xs font-semibold text-bone sm:text-sm"><i className="h-2 w-2 rounded-full bg-brand" />{t}</b>
              <small className="mt-1 block text-[11px] leading-snug text-bone/60 sm:text-xs">{s}</small>
            </div>
          </FadeIn>
        </div>
      ))}
      <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
          <FadeIn y={40}>
            <p className="mb-3 text-sm font-light uppercase tracking-widest text-bone/70 sm:text-base">Your videos reach thousands.</p>
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight" style={BIG}>Then what?</h2>
          </FadeIn>
          <AnimatedText className="max-w-[560px] text-center font-medium leading-relaxed text-bone" text="Someone watches your Reel and likes what you explain. But not everyone will call, and not everyone will send a message. Everyone has questions about your qualifications, speciality, process and availability. A website of your own gives them a clear next step." />
        </div>
        <FadeIn><ContactButton label="Build My Website" /></FadeIn>
      </div>
    </section>
  )
}

/* ---------- Services ---------- */
const SERVICES = [
  ['Video consultation booking', 'Viewers pick a preferred time and send their details. You see every request in one place.'],
  ['Custom doctor website', 'Designed around you and your practice, with your photo, qualifications and story.'],
  ['Speciality & treatments', 'Clear information, easy to understand.'],
  ['Appointment & callback requests', 'For in-clinic visits, and for people who prefer a call.'],
  ['Contact & clinic details', 'Location, hours and ways to reach you.'],
  ['Doctor dashboard & analytics', 'Manage interested patients and see how enquiries are coming in.'],
]
export function Services() {
  return (
    <section id="build" className={`bg-paper px-5 pb-28 pt-20 text-ink sm:px-8 sm:pt-24 md:px-10 md:pt-32 ${RADIUS}`}>
      <FadeIn><h2 className="mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28" style={BIG}>What we build</h2></FadeIn>
      <div className="mx-auto max-w-6xl">
        {SERVICES.map(([t, d], i) => (
          <FadeIn key={t} delay={i * 0.1}>
            <div className="flex items-start gap-5 py-8 sm:gap-10 sm:py-10 md:py-12" style={{ borderTop: '1px solid rgba(12,12,12,0.15)', borderBottom: i === SERVICES.length - 1 ? '1px solid rgba(12,12,12,0.15)' : undefined }}>
              <span className="w-[2.1ch] shrink-0 font-black tabular-nums leading-[0.9]" style={{ fontSize: 'clamp(3rem,10vw,140px)' }}>{String(i + 1).padStart(2, '0')}</span>
              <div className="pt-1 sm:pt-3">
                <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem,2.2vw,2.1rem)' }}>{t}</h3>
                <p className="mt-2 max-w-2xl font-light leading-relaxed opacity-60" style={{ fontSize: 'clamp(0.85rem,1.6vw,1.25rem)' }}>{d}</p>
              </div>
            </div>
          </FadeIn>
        ))}
        <FadeIn><p className="mt-10 text-sm font-light opacity-60">Built individually for each doctor. No promises of patient numbers, just a clear way for interested viewers to reach you.</p></FadeIn>
      </div>
    </section>
  )
}

/* ---------- How it works: stacking cards ---------- */
const Mk = ({ h, tone, tag, children }: { h: string; tone: string; tag: string; children: ReactNode }) => (
  <div className={`flex flex-col justify-between overflow-hidden rounded-[28px] p-3.5 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8 ${tone}`} style={{ height: h }}>
    <span className="acc text-[11px] sm:text-base" style={tone.includes('brand') ? { color: '#0C0C0C' } : undefined}>{tag}</span>
    <div>{children}</div>
  </div>
)
const Chip = ({ t, on }: { t: string; on?: boolean }) => <span className={`rounded-full border px-2 py-0.5 text-[9px] font-semibold sm:px-3 sm:py-1 sm:text-xs ${on ? 'border-ink bg-ink text-white' : 'border-current/30'}`}>{t}</span>
const A = 'clamp(112px,13vw,185px)', B = 'clamp(140px,17vw,255px)', C = `calc(${A} + ${B} + 12px)`
const Name = ({ t, s }: { t: string; s?: string }) => <><b className="block text-sm font-semibold leading-tight sm:text-2xl">{t}</b>{s && <small className="block text-[10px] opacity-60 sm:text-sm">{s}</small>}</>
const DashRow = ({ n, s, on }: { n: string; s: string; on?: boolean }) => <div className={`flex items-center justify-between rounded-xl px-2 py-1.5 text-[10px] sm:px-4 sm:py-2.5 sm:text-sm ${on ? 'bg-brand/15' : 'bg-ink/5'}`}><span className="font-semibold">{n}</span><span className="rounded-full bg-ink px-2 py-0.5 text-[9px] text-white sm:text-xs">{s}</span></div>

const CARDS = [
  { cat: 'Steps 1 to 3', name: 'They discover you', a: <Mk h={A} tone="bg-[#171717] text-bone" tag="1 · You post a Reel"><Name t="3 myths about sunscreen" s="@drsample" /></Mk>,
    b: <Mk h={B} tone="bg-brand text-ink" tag="2 · A viewer discovers you"><b className="block text-3xl font-black leading-none sm:text-6xl">12K</b><small className="text-[10px] sm:text-base">people watched</small><p className="mt-2 hidden w-fit rounded-2xl rounded-bl-sm bg-ink/10 px-4 py-2 text-sm font-medium sm:block">Can I consult this doctor online?</p></Mk>,
    c: <Mk h={C} tone="bg-paper text-ink" tag="3 · They tap the link in your bio"><div className="mb-4 grid h-10 w-10 place-items-center rounded-full bg-ink text-xs font-bold text-white sm:h-16 sm:w-16 sm:text-base">MS</div><Name t="drsample" s="Dermatologist · skin and hair, explained" /><span className="pulse mt-3 flex items-center justify-between rounded-full bg-ink px-4 py-2 text-[10px] font-semibold text-white sm:px-6 sm:py-3 sm:text-base">drsample.in <ArrowUpRight className="h-3 w-3 text-brand sm:h-5 sm:w-5" /></span></Mk> },
  { cat: 'Step 4', name: 'They explore your practice', a: <Mk h={A} tone="bg-paper text-ink" tag="4 · Your profile"><Name t="Dr. Meera Sample" s="Dermatologist · MD" /></Mk>,
    b: <Mk h={B} tone="bg-[#171717] text-bone" tag="Services & topics"><div className="flex flex-wrap gap-1.5"><Chip t="Sunscreen myths" /><Chip t="Hair fall" /><Chip t="Acne" /></div></Mk>,
    c: <Mk h={C} tone="bg-paper text-ink" tag="drsample.in"><div className="space-y-2 sm:space-y-3"><div className="h-2 w-4/5 rounded bg-ink/10 sm:h-3" /><div className="h-2 rounded bg-ink/10 sm:h-3" /><div className="h-2 w-1/2 rounded bg-ink/10 sm:h-3" /><span className="inline-block rounded-full bg-brand px-3 py-1 text-[10px] font-bold text-white sm:px-5 sm:py-2 sm:text-sm">Video consultation</span></div></Mk> },
  { cat: 'Steps 5 and 6', name: 'They request. You see it.', a: <Mk h={A} tone="bg-paper text-ink" tag="5 · They request a consultation"><div className="flex flex-wrap gap-1.5"><Chip t="Tue 3" on /><Chip t="Wed 4" /><Chip t="11:30" on /></div></Mk>,
    b: <Mk h={B} tone="bg-brand text-ink" tag="Request consultation"><b className="block text-lg font-black uppercase leading-none sm:text-4xl">Sent to your dashboard</b></Mk>,
    c: <Mk h={C} tone="bg-paper text-ink" tag="6 · Your dashboard"><div className="mb-3 grid grid-cols-3 gap-0.5 text-center text-[8px] uppercase tracking-tight opacity-70 sm:gap-1 sm:text-xs sm:tracking-normal"><div><b className="block text-lg sm:text-3xl">3</b>New</div><div><b className="block text-lg sm:text-3xl">5</b>Contacted</div><div><b className="block text-lg sm:text-3xl">2</b>Scheduled</div></div><div className="space-y-1.5"><DashRow n="Video consult · Tue 3" s="New" on /><DashRow n="Callback · Wed 4" s="Contacted" /></div></Mk> },
]

function StackCard({ i, p, d }: { i: number; p: MotionValue<number>; d: (typeof CARDS)[number] }) {
  const total = CARDS.length, target = 1 - (total - 1 - i) * 0.03
  const scale = useTransform(p, [i / total, 1], [1, target])
  return (
    <div className="min-h-[82svh] py-3">
      <motion.div className="sticky rounded-[32px] border-2 border-bone bg-ink p-4 [--t:1.25rem] sm:rounded-[48px] sm:p-6 sm:[--t:2.5rem] lg:rounded-[56px] lg:p-8 lg:[--t:3.5rem]" style={{ top: `calc(var(--t) + ${i * 20}px)`, scale, transformOrigin: 'top center' }}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="font-black tabular-nums leading-none text-bone" style={{ fontSize: 'clamp(2.5rem,8vw,110px)' }}>{String(i + 1).padStart(2, '0')}</span>
            <div><span className="acc text-sm sm:text-xl">{d.cat}</span><h3 className="font-medium uppercase leading-tight text-bone" style={{ fontSize: 'clamp(1rem,2.2vw,2.1rem)' }}>{d.name}</h3></div>
          </div>
          <GhostButton label="Build mine" />
        </div>
        <div className="grid grid-cols-[40fr_60fr] gap-3"><div className="flex flex-col gap-3">{d.a}{d.b}</div>{d.c}</div>
      </motion.div>
    </div>
  )
}
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section id="how" className={`relative z-10 -mt-10 bg-ink px-5 pb-32 pt-20 sm:-mt-12 sm:px-8 sm:pt-24 md:-mt-14 md:px-10 md:pt-32 ${RADIUS}`}>
      <FadeIn><h2 className="hero-heading mb-16 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28" style={BIG}>Reel to consult</h2></FadeIn>
      <div ref={ref} className="mx-auto max-w-6xl">{CARDS.map((d, i) => <StackCard key={i} i={i} p={scrollYProgress} d={d} />)}</div>
      <p className="mx-auto mt-6 max-w-6xl text-center text-sm font-light text-bone/50">Illustrative sample with fictional details. Not a real doctor or client.</p>
    </section>
  )
}


/* ---------- Client showcase (real site, facts from client brief only) ---------- */
export function ClientShowcase() {
  return (
    <section id="client" className="bg-ink px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <FadeIn>
          <h2 className="font-black uppercase leading-[0.95] tracking-tight text-bone" style={{ fontSize: 'clamp(2.2rem,5vw,4.5rem)' }}>Live now: <span className="acc">Dr. Vikas Shobraj</span></h2>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-bone/70 sm:text-lg">A website built for Dr. Vikas Shobraj, MBBS and founder of Sugar Mastery, so people who find him on Instagram can learn about him and get in touch.</p>
          <ul className="mt-8 grid gap-3 text-sm font-medium text-bone sm:text-base">
            <li className="flex items-center gap-3"><i className="h-2 w-2 rounded-full bg-brand" />Instagram: over 107K followers</li>
            <li className="flex items-center gap-3"><i className="h-2 w-2 rounded-full bg-brand" />Website: www.sugarmastery.in</li>
          </ul>
        </FadeIn>
        <FadeIn delay={0.15}>
          <div className="overflow-hidden rounded-[24px] border border-white/15 bg-paper text-ink shadow-[0_40px_80px_-40px_rgba(255,77,0,0.35)] sm:rounded-[32px]">
            <div className="flex items-center gap-2 border-b border-ink/10 bg-bone px-4 py-3">
              <i className="h-2.5 w-2.5 rounded-full bg-ink/20" /><i className="h-2.5 w-2.5 rounded-full bg-ink/20" /><i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
              <span className="ml-3 truncate rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink/70">www.sugarmastery.in</span>
            </div>
            <div className="flex flex-col gap-6 p-6 sm:p-10">
              <div className="flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-ink text-sm font-bold text-white">VS</div>
                <div><b className="block text-lg font-semibold leading-tight">Dr. Vikas Shobraj</b><small className="text-sm opacity-60">MBBS · Sugar Mastery</small></div>
              </div>
              <a href="https://www.sugarmastery.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-ink px-7 py-3.5 text-sm font-semibold uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5">Visit sugarmastery.in<ArrowUpRight className="h-4 w-4 text-brand" /></a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ---------- Contact ---------- */
const FIELDS = [
  ['name', 'Your name', 'text', 'name', true], ['profile', 'Instagram handle', 'text', 'off', true],
  ['phone', 'Phone', 'tel', 'tel', false], ['email', 'Email', 'email', 'email', false],
] as const
const RULES: Record<string, (v: string) => string | true> = {
  name: v => v.length > 1 || 'Please enter your name.',
  profile: v => v.length > 1 || 'Enter your Instagram handle.',
  phone: v => /^[+()\d\s-]{7,18}$/.test(v) || 'Enter a valid phone number.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email address.',
}
export function Contact() {
  const [err, setErr] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null)
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget
    const d = Object.fromEntries([...new FormData(form).entries()].map(([k, v]) => [k, String(v).trim()]))
    if (d.company) return // honeypot
    const errs: Record<string, string> = {}
    for (const k in RULES) { const r = RULES[k](d[k] || ''); if (r !== true) errs[k] = r }
    setErr(errs); setMsg(null)
    if (Object.keys(errs).length) { form.querySelector<HTMLElement>(`[name=${Object.keys(errs)[0]}]`)?.focus(); return }
    if (!cfg.formEndpoint && !cfg.whatsapp) { setMsg({ ok: false, t: `Please email ${cfg.email} or call ${cfg.phoneDisplay}.` }); return }
    setBusy(true)
    try {
      // Save first, so the enquiry exists even if WhatsApp is never opened.
      if (cfg.formEndpoint) {
        const r = await fetch(cfg.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name: d.name, profile: d.profile, phone: d.phone, email: d.email, source: 'anise.in' }) })
        if (!r.ok) throw new Error(String(r.status))
      }
      if (cfg.whatsapp) {
        setMsg({ ok: true, t: 'Opening WhatsApp…' })
        const t = `Hi ANISE, I’m ${d.name}. Instagram: ${d.profile}. Phone: ${d.phone}. Email: ${d.email}. I’d like to build my website.`
        location.href = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(t)}`
      } else { setMsg({ ok: true, t: 'Thank you. We’ve received your details and will be in touch.' }); form.reset() }
    } catch { setMsg({ ok: false, t: `Something went wrong and your details were not sent. Please try again or email ${cfg.email}.` }) }
    finally { setBusy(false) }
  }
  return (
    <section id="contact" className={`relative z-20 -mt-10 bg-brand px-5 pb-24 pt-20 text-ink sm:-mt-12 sm:px-8 sm:pt-24 md:-mt-14 md:px-10 md:pt-28 ${RADIUS}`}>
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16 xl:gap-20">
        <div>
          <FadeIn><h2 className="font-black uppercase leading-[0.95] tracking-tight" style={{ fontSize: 'clamp(2.2rem,4.8vw,4.4rem)' }}>Your next consultation could <span className="font-serif font-normal normal-case italic text-white">start with a video.</span></h2></FadeIn>
          <FadeIn delay={0.1}><p className="mt-6 max-w-md text-lg font-light">Give your audience a direct way to discover your practice and explore online consultations.</p>
            <p className="mt-6 max-w-md text-sm font-medium">Not a content creator? ANISE also builds professional websites and appointment enquiry pathways for practising doctors, specialists and clinics.</p>
            <ul className="mt-8 grid gap-3 text-base font-semibold">
              <li><a className="inline-flex items-center gap-3 border-b-2 border-ink pb-0.5" href={`https://wa.me/${cfg.whatsapp}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5" />WhatsApp {cfg.phoneDisplay}</a></li>
              <li><a className="inline-flex items-center gap-3 border-b-2 border-ink pb-0.5" href={`tel:+${cfg.whatsapp}`}><Phone className="h-5 w-5" />Call {cfg.phoneDisplay}</a></li>
              <li><a className="inline-flex items-center gap-3 border-b-2 border-ink pb-0.5" href={`mailto:${cfg.email}`}><Mail className="h-5 w-5" />{cfg.email}</a></li>
            </ul>
            </FadeIn>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-5 self-start sm:grid-cols-2 sm:gap-6">
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {FIELDS.map(([n, l, t, ac, full]) => (
            <label key={n} className={`flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider ${full ? 'sm:col-span-2' : ''}`}>{l}
              <input name={n} type={t} autoComplete={ac} placeholder={n === 'profile' ? '@yourhandle' : ''} aria-invalid={!!err[n]} className="w-full border-0 border-b-2 border-ink bg-transparent py-3 text-base font-medium normal-case tracking-normal text-ink outline-none placeholder:text-ink/40 focus:border-white aria-[invalid=true]:border-white" />
              <span className="min-h-[18px] text-[11px] normal-case tracking-normal text-white" role="alert">{err[n] && <b className="rounded bg-ink px-2 py-0.5">{err[n]}</b>}</span>
            </label>
          ))}
          {msg && <p role="status" className={`rounded-xl px-4 py-3 text-sm font-medium sm:col-span-2 ${msg.ok ? 'bg-white text-ink' : 'bg-ink text-white'}`}>{msg.t}</p>}
          <div className="flex flex-col gap-3 pt-1 sm:col-span-2 sm:flex-row sm:items-center">
            <button disabled={busy} className="inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 text-sm font-semibold uppercase tracking-widest text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60 sm:w-auto sm:flex-1 sm:px-7">
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>{busy ? 'Opening…' : cfg.whatsapp ? 'Continue on WhatsApp' : 'Send my details'}</span>
            </button>
            <a href={`tel:+${cfg.whatsapp}`} className="inline-flex h-14 w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-ink px-6 text-sm font-semibold uppercase tracking-widest transition-colors hover:bg-ink hover:text-white sm:w-auto sm:px-7">
              <Phone className="h-4 w-4 shrink-0" />
              <span>Call us</span>
            </a>
          </div>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink px-5 pb-10 pt-14 sm:px-8 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs"><div className="flex items-center gap-3"><img src="/logo-mark.png" alt="" className="h-9 w-auto" /><img src="/logo-text.png" alt="ANISE" className="h-4 w-auto" /></div>
          <p className="mt-4 font-light text-bone/60">Give your practice a presence that speaks for you.</p></div>
        <ul className="grid gap-2 text-sm font-medium">{NAV.map(([l, h]) => <li key={h}><a className="hover:text-brand" href={h}>{l}</a></li>)}</ul>
        <ul className="grid gap-2 text-sm font-medium"><li><a className="hover:text-brand" href={`https://wa.me/${cfg.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {cfg.phoneDisplay}</a></li><li><a className="hover:text-brand" href={`tel:+${cfg.whatsapp}`}>Call {cfg.phoneDisplay}</a></li><li><a className="hover:text-brand" href={`mailto:${cfg.email}`}>{cfg.email}</a></li>{cfg.instagram && <li><a className="hover:text-brand" href={cfg.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>}</ul>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 text-xs text-bone/50">© {new Date().getFullYear()} ANISE. All rights reserved.</p>
    </footer>
  )
}

/* Small floating CTA: shown after the hero, hidden once the contact section is on screen. */
export function FloatCta() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const vis = { top: true, contact: false }
    const io = new IntersectionObserver(es => { es.forEach(x => { vis[x.target.id as 'top' | 'contact'] = x.isIntersecting }); setShow(!vis.top && !vis.contact) })
    ;['top', 'contact'].forEach(id => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return (
    <a href="#contact" tabIndex={show ? 0 : -1} aria-hidden={!show} className={`fixed right-4 z-50 rounded-full bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-widest text-ink shadow-lg transition-all duration-300 sm:right-6 ${show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`} style={{ bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))' }}>Build My Website</a>
  )
}
