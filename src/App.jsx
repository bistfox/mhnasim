import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiMoon, FiSun, FiMenu, FiX, FiChevronUp } from 'react-icons/fi'
import { FaGithub, FaTwitter, FaWhatsapp, FaFacebook, FaInstagram, FaTelegram } from 'react-icons/fa'
// static import of the profile image (exists as profile.png)
import profileUrl from './assets/profile.png'

function handleImgError(e){
  try{
    e.currentTarget.onerror = null
    const svg = '<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><rect width="100%" height="100%" fill="#0b1220"/><text x="50%" y="50%" fill="#e6eef8" font-family="Arial, Helvetica, sans-serif" font-size="28" dominant-baseline="middle" text-anchor="middle">MH</text></svg>'
    e.currentTarget.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
  }catch(err){ /* ignore */ }
}

function SkillRing({ name, pct = 75, size = 100, stroke = 10 }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const dash = (pct / 100) * circumference
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="block">
        <defs>
          <linearGradient id={`g-${name}`} x1="0%" x2="100%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={radius} stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} fill="none" />
        <motion.circle cx={size/2} cy={size/2} r={radius} stroke={`url(#g-${name})`} strokeWidth={stroke} strokeLinecap="round" fill="none"
          strokeDasharray={`${circumference} ${circumference}`} strokeDashoffset={circumference - dash}
          initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: circumference - dash }} transition={{ duration: 1.2 }} />
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="#e6eef8" fontSize="18">{pct}%</text>
      </svg>
      <div className="mt-3 font-medium">{name}</div>
    </div>
  )
}

const projects = [
  { id: 1, title: 'Felixta', desc: 'Modern business & ecommerce site', url: 'https://www.felixta.xyz/', code: '#', tech: ['WordPress', 'HTML', 'CSS'] },
  { id: 2, title: 'AIO Calculator', desc: 'AI & utility calculator', url: 'https://aiocalculator.kesug.com/', code: '#', tech: ['JS', 'AI', 'Automation'] },
  { id: 3, title: 'FFNawab', desc: 'Online gaming tournament website', url: 'http://ffnawab.unaux.com/', code: '#', tech: ['WordPress', 'PHP'] },
  { id: 4, title: 'NGNews24', desc: 'News portal', url: 'http://ngnews24.com/', code: '#', tech: ['WordPress', 'SEO'] },
]

function makeThumbnailDataUrl(title, color1 = '#7c3aed', color2 = '#06b6d4'){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='360'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='0' stop-color='${color1}'/><stop offset='1' stop-color='${color2}'/></linearGradient></defs><rect width='100%' height='100%' fill='url(#g)' rx='12'/><text x='50%' y='50%' font-size='28' fill='white' font-family='Arial, Helvetica, sans-serif' text-anchor='middle' dominant-baseline='middle'>${title}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

function Nav({ dark, setDark }) {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed w-full z-40 bg-gradient-to-b from-transparent to-black/10 dark:to-black/40 backdrop-blur">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <div className="font-bold">MH Nasim</div>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="hover:underline">Home</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <button onClick={() => setDark(!dark)} className="p-2 rounded-md">
            {dark ? <FiSun /> : <FiMoon />}
          </button>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white/5 p-4">
          <a href="#about" className="block py-2">About</a>
          <a href="#projects" className="block py-2">Projects</a>
          <a href="#skills" className="block py-2">Skills</a>
          <a href="#contact" className="block py-2">Contact</a>
        </div>
      )}
    </nav>
  )
}

export default function App() {
  const [dark, setDark] = useState(() => {
    // load from localStorage, or fall back to system preference
    try {
      const saved = localStorage.getItem('theme')
      if (saved) return saved === 'dark'
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    } catch (e) {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch (e) {}
  }, [dark])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100">
      <Nav dark={dark} setDark={setDark} />

      <header id="home" className="pt-24">
        <div className="container flex flex-col-reverse md:flex-row items-center gap-8">
          <div className="flex-1">
            <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-extrabold">MH Nasim</motion.h1>
            <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-3 text-lg text-slate-300">WordPress & Web Designer · 4 years experience</motion.p>
            <div className="mt-5 flex gap-3">
              <a href="#projects" className="cta">See Projects</a>
              <a href="#contact" className="cta bg-transparent border border-white/10">Contact Me</a>
            </div>

            <div className="mt-6 flex gap-4 text-2xl">
              <a aria-label="github" href="#"><FaGithub /></a>
              <a aria-label="x" href="https://x.com/MHNasim1011" target="_blank" rel="noreferrer"><FaTwitter /></a>
              <a aria-label="whatsapp" href="#"><FaWhatsapp /></a>
            </div>
          </div>

          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative w-52 h-52 flex items-center justify-center">
            {/* animated gradient blob */}
            <motion.svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="absolute w-full h-full -z-10 blob-glow" preserveAspectRatio="xMidYMid slice"
              initial={{ rotate: 0 }} animate={{ rotate: 10 }} transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}>
              <defs>
                <linearGradient id="g1" x1="0%" x2="100%">
                  <stop offset="0%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <path fill="url(#g1)" d="M43.3,-59.6C56.9,-51.9,67.1,-39.6,71.4,-25.7C75.8,-11.8,74.5,3.8,68.6,17.3C62.7,30.9,52.2,42.3,39.9,50.3C27.6,58.4,13.8,62.9,0.6,62.2C-12.6,61.5,-25.2,55.6,-37.5,48.4C-49.8,41.1,-61.8,32.6,-67.9,19.8C-74.1,7,-74.3,-11,-67.8,-26.9C-61.2,-42.8,-47.9,-56.7,-33,-64C-18.2,-71.3,-2.1,-72,11.8,-68C25.7,-63.9,38.4,-55.5,43.3,-59.6Z" transform="translate(100 100)"/>
            </motion.svg>

            <div className="rounded-full ring-4 ring-white/5 p-1 shadow-xl bg-gradient-to-br from-white/5 to-black/10">
              <img src={profileUrl} alt="MH Nasim" className="w-44 h-44 rounded-full object-cover" onError={handleImgError} />
            </div>
          </motion.div>
        </div>
      </header>

      {/* wave divider */}
      <div className="-mt-6">
        <svg viewBox="0 0 1440 80" className="w-full" xmlns="http://www.w3.org/2000/svg">
          <path fill="url(#wgrad)" d="M0,32 C360,96 1080,-32 1440,32 L1440,80 L0,80 Z"></path>
          <defs>
            <linearGradient id="wgrad" x1="0%" x2="100%">
              <stop offset="0%" stopColor="#0f1724" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <main className="container">
        <section id="about" className="mt-12">
          <h2 className="text-2xl font-semibold">About</h2>
          <p className="mt-3 text-slate-300">Hi, I'm MH Nasim. I design and build WordPress websites with a focus on usability, SEO and performance. I also work on JS interactions and automation to save time for clients.</p>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card">4 years Experience</div>
            <div className="card">20+ Projects</div>
            <div className="card">Based in Dhaka</div>
            <div className="card">SEO & Automation</div>
          </div>
        </section>

        <section id="projects" className="mt-12">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {projects.map(p => (
              <motion.article key={p.id} whileHover={{ scale: 1.02 }} className="card glass-card">
                <div className="h-40 bg-white/5 rounded-md flex items-center justify-center glass-card overflow-hidden">
                  <img src={makeThumbnailDataUrl(p.title)} alt={`${p.title} preview`} className="w-full h-full object-cover" />
                </div>
                <h3 className="mt-3 font-semibold">{p.title}</h3>
                <p className="text-slate-300 mt-1">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-sm text-slate-400">{p.tech.map(t => <span key={t} className="px-2 py-1 bg-white/3 rounded">{t}</span>)}</div>
                <div className="mt-4 flex gap-2">
                  <a className="cta" href={p.url} target="_blank" rel="noreferrer">Live</a>
                  <a className="cta bg-transparent border border-white/10" href={p.code || '#'} target="_blank" rel="noreferrer">Code</a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="skills" className="mt-12">
          <h2 className="text-2xl font-semibold">Skills</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-6 items-center">
            {/* animated skill rings */}
            {[
              { name: 'WordPress', pct: 95 },
              { name: 'HTML', pct: 95 },
              { name: 'CSS', pct: 92 },
              { name: 'JavaScript', pct: 70 },
              { name: 'React', pct: 70 },
              { name: 'Tailwind', pct: 65 },
              { name: 'SEO', pct: 88 },
              { name: 'Automation', pct: 85 },
            ].map(s => (
              <div key={s.name} className="card text-center p-6">
                <SkillRing name={s.name} pct={s.pct} />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mt-12">
          <h2 className="text-2xl font-semibold">Contact</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <form className="card p-6 flex flex-col gap-3">
              <input className="p-3 bg-transparent border border-white/10 rounded" placeholder="Your name" />
              <input className="p-3 bg-transparent border border-white/10 rounded" placeholder="Your email" />
              <textarea className="p-3 bg-transparent border border-white/10 rounded" placeholder="Message" rows={6} />
              <button className="cta w-max">Send Message</button>
            </form>

            <div className="card p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/5 rounded-lg flex items-center justify-center">
                  <img src={profileUrl} alt="MH Nasim" className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                  <div className="font-semibold">MH Nasim</div>
                  <div className="text-slate-400 text-sm">WordPress & Web Designer · 4 years experience</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3">
                  <FaWhatsapp />
                  <a href="https://wa.me/8801912288872" className="underline">+88 01912288872</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaGithub />
                  <a href="https://github.com/nasim10112007" target="_blank" rel="noreferrer" className="underline">github.com/nasim10112007</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaFacebook />
                  <a href="https://www.facebook.com/mhnasim1011" target="_blank" rel="noreferrer" className="underline">facebook.com/mhnasim1011</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaInstagram />
                  <a href="https://www.instagram.com/mhnasim1011/" target="_blank" rel="noreferrer" className="underline">instagram.com/mhnasim1011</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaTelegram />
                  <a href="https://t.me/mhnasim1011" target="_blank" rel="noreferrer" className="underline">t.me/mhnasim1011</a>
                </div>
                <div className="flex items-center gap-3">
                  <FaTwitter />
                  <a href="https://x.com/MHNasim1011" target="_blank" rel="noreferrer" className="underline">x.com/MHNasim1011</a>
                </div>
                <div className="flex items-center gap-3">
                  <a className="flex items-center gap-2 text-slate-200" href="mailto:nasimmnasim00@gmail.com">nasimmnasim00@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer mt-12">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} MH Nasim — Built with XeNon</div>
          <div className="flex items-center gap-4 text-2xl">
            <a href="mailto:nasimmnasim00@gmail.com" aria-label="email">✉️</a>
            <a href="https://www.facebook.com/mhnasim1011" target="_blank" rel="noreferrer" aria-label="facebook"><FaFacebook /></a>
            <a href="https://www.instagram.com/mhnasim1011/" target="_blank" rel="noreferrer" aria-label="instagram"><FaInstagram /></a>
            <a href="https://x.com/MHNasim1011" target="_blank" rel="noreferrer" aria-label="x"><FaTwitter /></a>
            <a href="https://t.me/mhnasim1011" target="_blank" rel="noreferrer" aria-label="telegram"><FaTelegram /></a>
            <a href="https://github.com/nasim10112007" target="_blank" rel="noreferrer" aria-label="github"><FaGithub /></a>
            <a href="https://wa.me/8801912288872" target="_blank" rel="noreferrer" aria-label="whatsapp"><FaWhatsapp /></a>
          </div>
        </div>
      </footer>

      <a href="#home" className="fixed right-6 bottom-6 bg-gradient-to-r from-purple-600 to-indigo-500 p-3 rounded-full shadow-lg text-white"><FiChevronUp /></a>
    </div>
  )
}
