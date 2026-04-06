import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useInView } from 'framer-motion'

const B = import.meta.env.BASE_URL

/* ─── Photo data ─────────────────────────────────────────── */
const ALL_PHOTOS = [
  { id: 1,  f: 'p1270769-avec-accentuation-bruit.webp', cat: 'portrait',  t: 'Lumière Rouge' },
  { id: 2,  f: 'p1090055.webp',                          cat: 'portrait',  t: 'Sous la Pluie' },
  { id: 3,  f: 'p1320776.webp',                          cat: 'portrait',  t: 'Éclat Sombre' },
  { id: 4,  f: 'p1350171-1.webp',                        cat: 'portrait',  t: 'Fenêtre' },
  { id: 5,  f: 'p1110401-2.webp',                        cat: 'portrait',  t: 'Cygnes' },
  { id: 6,  f: 'p1270794-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Ombre' },
  { id: 7,  f: 'p1270807-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Regard' },
  { id: 8,  f: 'p1280858-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Intensité' },
  { id: 9,  f: 'p1280881-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Contrejour' },
  { id: 10, f: 'p1280951-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Grain' },
  { id: 11, f: 'p1290159-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Profondeur' },
  { id: 12, f: 'p1290299-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Silence' },
  { id: 13, f: 'p1300771-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Mystère' },
  { id: 14, f: 'p1310419-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Détail' },
  { id: 15, f: 'p1310446-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Douceur' },
  { id: 16, f: 'p1310609-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Âme' },
  { id: 17, f: 'p1310766-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Rêve' },
  { id: 18, f: 'p1310819-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Expression' },
  { id: 19, f: 'p1340714-avec-accentuation-bruit.webp',  cat: 'portrait',  t: 'Présence' },
  { id: 20, f: 'p1280127.webp',                          cat: 'portrait',  t: 'Vision' },
  { id: 21, f: 'p1280145.webp',                          cat: 'portrait',  t: 'Instant' },
  { id: 22, f: 'p1010953.webp',                          cat: 'mode',      t: 'Sommet' },
  { id: 23, f: 'p1150510.webp',                          cat: 'mode',      t: 'Damier' },
  { id: 24, f: 'p1290127.webp',                          cat: 'mode',      t: 'Rouge Passion' },
  { id: 25, f: 'p1300655.webp',                          cat: 'mode',      t: 'Béton Blanc' },
  { id: 26, f: 'p1280230.webp',                          cat: 'mode',      t: 'Minimal' },
  { id: 27, f: 'p1290352.webp',                          cat: 'mode',      t: 'Attitude' },
  { id: 28, f: 'p1290650.webp',                          cat: 'mode',      t: 'Posture' },
  { id: 29, f: 'p1300673.webp',                          cat: 'mode',      t: 'Ligne' },
  { id: 30, f: 'p1300715.webp',                          cat: 'mode',      t: 'Texture' },
  { id: 31, f: 'p1300865.webp',                          cat: 'mode',      t: 'Mouvement' },
  { id: 32, f: 'p1300900.webp',                          cat: 'mode',      t: 'Grâce' },
  { id: 33, f: 'p1310849.webp',                          cat: 'mode',      t: 'Équilibre' },
  { id: 34, f: 'p1310958.webp',                          cat: 'mode',      t: 'Forme' },
  { id: 35, f: 'p1320793.webp',                          cat: 'mode',      t: 'Caractère' },
  { id: 36, f: 'p1320861.webp',                          cat: 'mode',      t: 'Contraste' },
  { id: 37, f: 'p1350085.webp',                          cat: 'mode',      t: 'Couleur' },
  { id: 38, f: 'p1350052.webp',                          cat: 'mode',      t: 'Silhouette' },
  { id: 39, f: 'p1310803.webp',                          cat: 'mode',      t: 'Espace' },
  { id: 40, f: 'p1280093.webp',                          cat: 'urbaine',   t: 'Nuit Électrique' },
  { id: 41, f: 'p1310683.webp',                          cat: 'urbaine',   t: 'Lyon' },
  { id: 42, f: 'p1140367.webp',                          cat: 'urbaine',   t: 'Rue' },
  { id: 43, f: 'p1150635.webp',                          cat: 'urbaine',   t: 'Architecture' },
  { id: 44, f: 'p1160024.webp',                          cat: 'urbaine',   t: 'Ville' },
  { id: 45, f: 'p1240906.webp',                          cat: 'urbaine',   t: 'Passage' },
  { id: 46, f: 'p1250885.webp',                          cat: 'urbaine',   t: 'Angle' },
  { id: 47, f: 'p1240530.jpg',                           cat: 'urbaine',   t: 'Horizon' },
  { id: 48, f: 'p1210815.jpg',                           cat: 'evenement', t: 'Baby Shower' },
  { id: 49, f: 'p1210830.jpg',                           cat: 'evenement', t: 'Célébration' },
  { id: 50, f: 'p1210836.jpg',                           cat: 'evenement', t: 'Joie' },
  { id: 51, f: 'p1230712.webp',                          cat: 'corporate', t: 'Métier' },
  { id: 52, f: 'p1340822.webp',                          cat: 'corporate', t: 'Innovation' },
]

// Bento picks: 12 most visually striking photos
const BENTO = [
  { ...ALL_PHOTOS[0],  span: 'tall-2' },   // red light — tall feature
  { ...ALL_PHOTOS[1],  span: 'normal' },   // bridge
  { ...ALL_PHOTOS[21], span: 'normal' },   // rooftop
  { ...ALL_PHOTOS[39], span: 'normal' },   // neon night
  { ...ALL_PHOTOS[4],  span: 'wide-2' },   // swans — wide
  { ...ALL_PHOTOS[40], span: 'normal' },   // Lyon city
  { ...ALL_PHOTOS[2],  span: 'normal' },   // dark portrait
  { ...ALL_PHOTOS[24], span: 'normal' },   // white wall
  { ...ALL_PHOTOS[23], span: 'normal' },   // red dress
  { ...ALL_PHOTOS[50], span: 'normal' },   // machinery
  { ...ALL_PHOTOS[3],  span: 'normal' },   // window
  { ...ALL_PHOTOS[51], span: 'normal' },   // sparks
]

/* ─── Scroll utility ─────────────────────────────────────── */
const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

/* ─── Custom magnetic cursor ─────────────────────────────── */
function Cursor() {
  const dot  = useRef(null)
  const ring = useRef(null)
  const pos  = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })
  const [hov, setHov] = useState(false)
  const [click, setClick] = useState(false)
  const raf  = useRef(null)

  useEffect(() => {
    const move = e => { pos.current = { x: e.clientX, y: e.clientY } }
    const enter = e => { if (e.target.closest('a,button,[data-cursor]')) setHov(true) }
    const leave = () => setHov(false)
    const down  = () => setClick(true)
    const up    = () => setClick(false)
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', enter)
    window.addEventListener('mouseout',  leave)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup',   up)

    const loop = () => {
      if (dot.current) {
        dot.current.style.transform = `translate(${pos.current.x - 5}px, ${pos.current.y - 5}px)`
      }
      if (ring.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12
        const size = click ? 16 : hov ? 48 : 32
        ring.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px)`
        ring.current.style.width  = size + 'px'
        ring.current.style.height = size + 'px'
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', enter)
      window.removeEventListener('mouseout',  leave)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup',   up)
      cancelAnimationFrame(raf.current)
    }
  }, [hov, click])

  return (
    <>
      <div ref={dot}  style={{ position:'fixed',top:0,left:0,width:10,height:10,borderRadius:'50%',background:'#D4291A',zIndex:9999,pointerEvents:'none',transition:'opacity 0.3s' }} />
      <div ref={ring} style={{ position:'fixed',top:0,left:0,width:32,height:32,borderRadius:'50%',border:'1px solid #D4291A',zIndex:9998,pointerEvents:'none',transition:'width 0.3s,height 0.3s,border-color 0.3s',mixBlendMode: hov ? 'multiply' : 'normal' }} />
    </>
  )
}

/* ─── Navbar ─────────────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    ['portfolio', 'Portfolio'], ['sessions', 'Sessions'],
    ['booking',   'Réserver'],  ['contact',  'Contact'],
  ]

  return (
    <>
      <motion.nav
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
          height: scrolled ? '58px' : '72px',
          background: scrolled ? 'rgba(242,237,228,0.94)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(13,13,13,0.08)' : 'none',
          transition: 'height 0.4s ease, background 0.4s ease',
        }}
      >
        {/* Logo */}
        <button onClick={() => scrollTo('hero')}
          style={{ background:'none', border:'none', padding:0, display:'flex', alignItems:'baseline', gap:'0.3rem' }}>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:900, fontStyle:'italic', color:'#0D0D0D', letterSpacing:'-0.01em' }}>view</span>
          <span style={{ fontFamily:"'Josefin Sans',sans-serif", fontSize:'0.55rem', fontWeight:100, letterSpacing:'0.3em', color:'#D4291A', textTransform:'uppercase', alignSelf:'center' }}>by</span>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:900, color:'#D4291A', letterSpacing:'0.05em' }}>DARYL</span>
        </button>

        {/* Desktop nav */}
        <ul className="nav-desk" style={{ display:'flex', gap:'2.5rem', listStyle:'none', margin:0, padding:0 }}>
          {links.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                style={{
                  background:'none', border:'none',
                  fontFamily:"'Josefin Sans',sans-serif", fontWeight:300, fontSize:'0.7rem',
                  letterSpacing:'0.2em', textTransform:'uppercase',
                  color: id === 'booking' ? '#D4291A' : '#3A3530',
                  transition:'color 0.2s', paddingBottom:'2px',
                  borderBottom: id === 'booking' ? '1px solid #D4291A' : 'none',
                }}
                onMouseEnter={e => { if(id !== 'booking') e.target.style.color='#0D0D0D' }}
                onMouseLeave={e => { if(id !== 'booking') e.target.style.color='#3A3530' }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button className="nav-ham" onClick={() => setOpen(o=>!o)}
          style={{ background:'none', border:'none', padding:'4px', display:'none', flexDirection:'column', gap:'5px' }}>
          {[0,1,2].map(i => (
            <motion.span key={i} style={{ display:'block', width:'22px', height:'1px', background:'#0D0D0D' }}
              animate={open ? i===0?{rotate:45,y:6}:i===2?{rotate:-45,y:-6}:{opacity:0} : {rotate:0,y:0,opacity:1}}
              transition={{ duration:0.28 }}
            />
          ))}
        </button>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:0.4,ease:[0.22,1,0.36,1]}}
            style={{
              position:'fixed', top:0, right:0, bottom:0, width:'min(360px, 85vw)', zIndex:99,
              background:'#0D0D0D', padding:'6rem 3rem 3rem',
              display:'flex', flexDirection:'column', gap:'2rem',
            }}
          >
            <button onClick={() => setOpen(false)} style={{ position:'absolute', top:'1.5rem', right:'1.5rem', background:'none', border:'1px solid rgba(255,255,255,0.15)', color:'#fff', width:'40px', height:'40px', fontSize:'1rem' }}>✕</button>
            {links.map(([id, label]) => (
              <button key={id} onClick={() => { setOpen(false); scrollTo(id) }}
                style={{ background:'none', border:'none', textAlign:'left', fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:700, fontStyle:'italic', color: id==='booking'?'#D4291A':'#F2EDE4' }}>
                {label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media(max-width:768px){ .nav-desk{display:none!important} .nav-ham{display:flex!important} }
      `}</style>
    </>
  )
}

/* ─── Hero — split screen ────────────────────────────────── */
function Hero() {
  const ref  = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref })
  const photoScale = useTransform(scrollYProgress, [0,1], [1, 1.12])
  const textY = useTransform(scrollYProgress, [0,1], ['0%','18%'])

  return (
    <section id="hero" ref={ref} style={{ height:'100svh', display:'grid', gridTemplateColumns:'42fr 58fr', position:'relative', overflow:'hidden' }}>
      {/* Left — cream text panel */}
      <div style={{
        background:'#F2EDE4', display:'flex', flexDirection:'column',
        justifyContent:'center', padding:'0 clamp(2rem,5vw,5rem)',
        position:'relative', zIndex:2,
      }}>
        <motion.div style={{ y: textY }}>
          <motion.p
            initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.6, duration:0.7 }}
            style={{ fontFamily:"'Josefin Sans',sans-serif", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'2rem', display:'flex', alignItems:'center', gap:'0.8rem' }}
          >
            <span style={{ width:'2rem', height:'1px', background:'#D4291A', display:'inline-block' }} />
            DORILAS DARYL — PHOTOGRAPHE
          </motion.p>

          {/* Stacked title */}
          {[
            { text:'CAP-',    style:{ fontWeight:900, fontStyle:'normal', fontSize:'clamp(3.5rem,8vw,7.5rem)', lineHeight:0.9 } },
            { text:'TU-',     style:{ fontWeight:400, fontStyle:'italic', fontSize:'clamp(3.5rem,8vw,7.5rem)', lineHeight:0.9 } },
            { text:'RER',     style:{ fontWeight:900, fontStyle:'normal', fontSize:'clamp(3.5rem,8vw,7.5rem)', lineHeight:0.9, color:'#D4291A' } },
          ].map(({ text, style }, i) => (
            <div key={i} style={{ overflow:'hidden' }}>
              <motion.div
                initial={{ y:'110%' }} animate={{ y:0 }}
                transition={{ delay: 0.8 + i * 0.12, duration:0.8, ease:[0.22,1,0.36,1] }}
              >
                <span style={{ fontFamily:"'Playfair Display',serif", letterSpacing:'-0.03em', color:'#0D0D0D', display:'block', ...style }}>
                  {text}
                </span>
              </motion.div>
            </div>
          ))}

          <motion.div
            initial={{ scaleX:0 }} animate={{ scaleX:1 }}
            transition={{ delay:1.4, duration:0.8, ease:[0.22,1,0.36,1] }}
            style={{ height:'1px', background:'#D4291A', margin:'2rem 0', transformOrigin:'left' }}
          />

          <motion.p
            initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.6, duration:0.7 }}
            style={{ fontFamily:"'Inter',sans-serif", fontWeight:300, fontSize:'clamp(0.85rem,1.3vw,0.95rem)', color:'#6A6460', lineHeight:1.7, maxWidth:'360px', marginBottom:'2.5rem' }}
          >
            Si tu lis ceci, c'est que je suis certainement la personne qu'il te faut. Portraits · Mode · Événements
          </motion.p>

          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.8, duration:0.7 }}
            style={{ display:'flex', gap:'0.8rem', flexWrap:'wrap' }}>
            <RedBtn onClick={() => scrollTo('portfolio')}>Voir le portfolio</RedBtn>
            <OutBtn onClick={() => scrollTo('booking')}>Réserver</OutBtn>
          </motion.div>
        </motion.div>

        {/* Vertical label */}
        <div style={{
          position:'absolute', right:'-0.5rem', top:'50%',
          transform:'translateY(-50%) rotate(90deg)',
          transformOrigin:'center',
          fontFamily:"'Josefin Sans',sans-serif", fontWeight:100,
          fontSize:'0.55rem', letterSpacing:'0.4em', color:'rgba(13,13,13,0.2)',
          textTransform:'uppercase', whiteSpace:'nowrap',
        }}>
          ©viewbydaryl — Lyon, France
        </div>
      </div>

      {/* Right — photo */}
      <div style={{ position:'relative', overflow:'hidden' }}>
        <motion.div style={{ scale: photoScale, width:'100%', height:'100%', position:'absolute', inset:0 }}>
          <motion.img
            src={`${B}photos/p1090055.webp`}
            alt="viewbydaryl"
            initial={{ clipPath:'inset(0 100% 0 0)' }}
            animate={{ clipPath:'inset(0 0% 0 0)' }}
            transition={{ delay:0.3, duration:1.2, ease:[0.76,0,0.24,1] }}
            style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top' }}
          />
          {/* red overlay strip at top */}
          <div style={{ position:'absolute', top:0, left:0, right:0, height:'4px', background:'#D4291A' }} />
        </motion.div>

        {/* Index counter */}
        <motion.div
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2, duration:0.6 }}
          style={{ position:'absolute', bottom:'2rem', right:'2rem', textAlign:'right' }}
        >
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'3rem', fontWeight:900, color:'rgba(242,237,228,0.15)', lineHeight:1 }}>01</span>
          <p style={{ fontFamily:"'Josefin Sans',sans-serif", fontSize:'0.6rem', letterSpacing:'0.25em', color:'rgba(242,237,228,0.5)', textTransform:'uppercase' }}>Sous la Pluie</p>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2.4 }}
        style={{ position:'absolute', bottom:'2rem', left:'50%', transform:'translateX(-50%)', zIndex:3 }}
      >
        <motion.div
          animate={{ y:[0,10,0] }} transition={{ repeat:Infinity, duration:2, ease:'easeInOut' }}
          style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'0.4rem' }}
        >
          <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.5rem', letterSpacing:'0.3em', color:'#8A8278', textTransform:'uppercase' }}>Scroll</span>
          <div style={{ width:'1px', height:'2.5rem', background:'linear-gradient(to bottom, #D4291A, transparent)' }} />
        </motion.div>
      </motion.div>

      <style>{`@media(max-width:700px){#hero{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}

/* ─── Button helpers ─────────────────────────────────────── */
function RedBtn({ children, onClick, type='button', full=false }) {
  const [h, sH] = useState(false)
  return (
    <button type={type} onClick={onClick}
      onMouseEnter={() => sH(true)} onMouseLeave={() => sH(false)}
      style={{
        fontFamily:"'Josefin Sans',sans-serif", fontWeight:400, fontSize:'0.68rem',
        letterSpacing:'0.22em', textTransform:'uppercase',
        padding:'0.85rem 2rem',
        background: h ? '#B31E10' : '#D4291A', color:'#fff',
        border:'none', transition:'background 0.25s, transform 0.25s',
        transform: h ? 'translateY(-2px)' : 'none',
        width: full ? '100%' : 'auto',
      }}>
      {children}
    </button>
  )
}

function OutBtn({ children, onClick, type='button' }) {
  const [h, sH] = useState(false)
  return (
    <button type={type} onClick={onClick}
      onMouseEnter={() => sH(true)} onMouseLeave={() => sH(false)}
      style={{
        fontFamily:"'Josefin Sans',sans-serif", fontWeight:300, fontSize:'0.68rem',
        letterSpacing:'0.22em', textTransform:'uppercase',
        padding:'0.85rem 2rem',
        background:'transparent',
        color: h ? '#0D0D0D' : '#3A3530',
        border:`1px solid ${h ? 'rgba(13,13,13,0.4)' : 'rgba(13,13,13,0.18)'}`,
        transition:'color 0.25s, border-color 0.25s, transform 0.25s',
        transform: h ? 'translateY(-2px)' : 'none',
      }}>
      {children}
    </button>
  )
}

/* ─── Marquee ────────────────────────────────────────────── */
function Marquee() {
  const items = ['PORTRAIT','·','MODE URBAINE','·','ÉVÉNEMENTS','·','CORPORATE','·','RÉSERVATIONS','·','LYON, FRANCE','·']
  const repeated = [...items,...items,...items]
  return (
    <div style={{ background:'#0D0D0D', overflow:'hidden', padding:'1rem 0', borderTop:'3px solid #D4291A', borderBottom:'3px solid #D4291A' }}>
      <motion.div
        animate={{ x: [0, '-33.333%'] }}
        transition={{ duration:28, ease:'linear', repeat:Infinity }}
        style={{ display:'flex', gap:'2rem', whiteSpace:'nowrap', width:'max-content' }}
      >
        {repeated.map((t,i) => (
          <span key={i} style={{
            fontFamily:"'Josefin Sans',sans-serif",
            fontWeight: t==='·' ? 100 : 300,
            fontSize:'0.72rem', letterSpacing:'0.25em', textTransform:'uppercase',
            color: t==='·' ? '#D4291A' : '#F2EDE4',
          }}>
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

/* ─── Reveal wrapper ─────────────────────────────────────── */
function R({ children, delay=0, style={} }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once:true, margin:'-60px' })
  return (
    <motion.div ref={ref} style={style}
      initial={{ opacity:0, y:36 }} animate={inView ? { opacity:1, y:0 } : {}}
      transition={{ delay, duration:0.85, ease:[0.22,1,0.36,1] }}>
      {children}
    </motion.div>
  )
}

/* ─── Portfolio — Bento + full gallery ───────────────────── */
function Portfolio() {
  const [activeCat, setActiveCat] = useState('tout')
  const [lightbox, setLightbox] = useState(null)
  const cats = [
    { k:'tout', l:'Tout' },
    { k:'portrait', l:'Portrait' },
    { k:'mode', l:'Mode' },
    { k:'urbaine', l:'Urbaine' },
    { k:'evenement', l:'Événement' },
    { k:'corporate', l:'Corporate' },
  ]
  const filtered = activeCat === 'tout' ? ALL_PHOTOS : ALL_PHOTOS.filter(p => p.cat === activeCat)

  const prev = useCallback(() => {
    if (!lightbox) return
    const idx = filtered.findIndex(p => p.id === lightbox.id)
    setLightbox(filtered[(idx - 1 + filtered.length) % filtered.length])
  }, [lightbox, filtered])

  const next = useCallback(() => {
    if (!lightbox) return
    const idx = filtered.findIndex(p => p.id === lightbox.id)
    setLightbox(filtered[(idx + 1) % filtered.length])
  }, [lightbox, filtered])

  useEffect(() => {
    const h = e => {
      if (!lightbox) return
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [lightbox, prev, next])

  return (
    <section id="portfolio" style={{ background:'#F2EDE4', padding:'clamp(5rem,10vw,9rem) 0' }}>
      {/* Header */}
      <div style={{ padding:'0 clamp(1.5rem,5vw,4rem)', maxWidth:'1400px', margin:'0 auto' }}>
        <R>
          <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:'1.5rem', marginBottom:'clamp(3rem,5vw,4rem)' }}>
            <div>
              <p style={{ fontFamily:"'Josefin Sans',sans-serif", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'0.5rem' }}>02 — Mes Travaux</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.5rem,5vw,4.5rem)', fontWeight:900, fontStyle:'italic', color:'#0D0D0D', margin:0, letterSpacing:'-0.02em' }}>
                Port<span style={{ color:'#D4291A' }}>folio</span>
              </h2>
            </div>
            {/* Category tabs */}
            <div style={{ display:'flex', gap:'0.3rem', flexWrap:'wrap' }}>
              {cats.map(c => (
                <button key={c.k} onClick={() => setActiveCat(c.k)}
                  style={{
                    background: activeCat===c.k ? '#0D0D0D' : 'transparent',
                    border:'1px solid rgba(13,13,13,0.15)',
                    color: activeCat===c.k ? '#F2EDE4' : '#6A6460',
                    fontFamily:"'Josefin Sans',sans-serif", fontWeight:300,
                    fontSize:'0.65rem', letterSpacing:'0.18em', textTransform:'uppercase',
                    padding:'0.4rem 0.9rem', transition:'all 0.25s',
                  }}
                  onMouseEnter={e => { if(activeCat!==c.k) { e.currentTarget.style.background='rgba(13,13,13,0.06)'; e.currentTarget.style.color='#0D0D0D' } }}
                  onMouseLeave={e => { if(activeCat!==c.k) { e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#6A6460' } }}
                >
                  {c.l}
                </button>
              ))}
            </div>
          </div>
        </R>
      </div>

      {/* Bento Grid — shown only in "tout" view */}
      {activeCat === 'tout' && (
        <div style={{ padding:'0 clamp(1.5rem,5vw,4rem)', maxWidth:'1400px', margin:'0 auto 2rem' }}>
          <R>
            <div style={{
              display:'grid',
              gridTemplateColumns:'repeat(4, 1fr)',
              gridAutoRows:'220px',
              gap:'6px',
            }}>
              {BENTO.map((p, i) => {
                const isWide = p.span === 'wide-2'
                const isTall = p.span === 'tall-2'
                return (
                  <BentoCell key={p.id} photo={p} isWide={isWide} isTall={isTall}
                    onClick={() => setLightbox(p)} delay={i * 0.04} />
                )
              })}
            </div>
          </R>
        </div>
      )}

      {/* All photos grid (filtered) */}
      <div style={{ padding:'0 clamp(1.5rem,5vw,4rem)', maxWidth:'1400px', margin:'0 auto' }}>
        {activeCat !== 'tout' && (
          <motion.div layout style={{ columns:'clamp(160px,25vw,300px)', columnGap:'6px' }}>
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div key={p.id} layout
                  initial={{ opacity:0, scale:0.92 }} animate={{ opacity:1, scale:1 }}
                  exit={{ opacity:0 }} transition={{ duration:0.4, delay:i*0.03 }}
                  style={{ breakInside:'avoid', marginBottom:'6px', overflow:'hidden', position:'relative' }}
                  onClick={() => setLightbox(p)}
                  data-cursor
                >
                  <PhotoCard src={`${B}photos/${p.f}`} title={p.t} cat={p.cat} bw />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {activeCat === 'tout' && (
          <R delay={0.2}>
            <button onClick={() => scrollTo('filmstrip')}
              style={{
                background:'none', border:'1px solid rgba(13,13,13,0.18)', padding:'0.8rem 2.5rem',
                fontFamily:"'Josefin Sans',sans-serif", fontSize:'0.68rem', fontWeight:300,
                letterSpacing:'0.22em', textTransform:'uppercase', color:'#3A3530',
                transition:'all 0.25s', marginTop:'1.5rem',
                display:'flex', alignItems:'center', gap:'0.8rem',
              }}
              onMouseEnter={e => { e.currentTarget.style.background='#0D0D0D'; e.currentTarget.style.color='#F2EDE4' }}
              onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.color='#3A3530' }}
            >
              <span>↓</span> Voir toutes les photos ({ALL_PHOTOS.length})
            </button>
          </R>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            transition={{ duration:0.25 }}
            onClick={() => setLightbox(null)}
            style={{ position:'fixed', inset:0, zIndex:200, background:'rgba(13,13,13,0.97)', display:'flex', alignItems:'center', justifyContent:'center' }}
          >
            <button style={{ position:'absolute', top:'1.5rem', right:'1.5rem', background:'none', border:'1px solid rgba(242,237,228,0.2)', color:'#F2EDE4', width:'44px', height:'44px', fontSize:'1rem' }} onClick={() => setLightbox(null)}>✕</button>
            <button style={{ position:'absolute', left:'clamp(0.5rem,2vw,2rem)', top:'50%', transform:'translateY(-50%)', background:'none', border:'1px solid rgba(242,237,228,0.2)', color:'#F2EDE4', width:'48px', height:'48px', fontSize:'1.5rem', zIndex:10 }} onClick={e => { e.stopPropagation(); prev() }}>‹</button>
            <motion.div key={lightbox.id} initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0 }}
              onClick={e => e.stopPropagation()}
              style={{ maxWidth:'90vw', maxHeight:'88vh' }}>
              <img src={`${B}photos/${lightbox.f}`} alt={lightbox.t} style={{ maxWidth:'90vw', maxHeight:'82vh', objectFit:'contain', display:'block' }} />
              <div style={{ padding:'0.8rem 0.5rem 0', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'1rem', fontStyle:'italic', color:'#F2EDE4', margin:0 }}>{lightbox.t}</p>
                <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.6rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#D4291A' }}>{lightbox.cat}</span>
              </div>
            </motion.div>
            <button style={{ position:'absolute', right:'clamp(0.5rem,2vw,2rem)', top:'50%', transform:'translateY(-50%)', background:'none', border:'1px solid rgba(242,237,228,0.2)', color:'#F2EDE4', width:'48px', height:'48px', fontSize:'1.5rem', zIndex:10 }} onClick={e => { e.stopPropagation(); next() }}>›</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function BentoCell({ photo, isWide, isTall, onClick, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once:true, margin:'-30px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity:0, scale:0.95 }}
      animate={inView ? { opacity:1, scale:1 } : {}}
      transition={{ delay, duration:0.6, ease:[0.22,1,0.36,1] }}
      style={{
        gridColumn: isWide ? 'span 2' : 'span 1',
        gridRow:    isTall ? 'span 2' : 'span 1',
        overflow:'hidden', position:'relative',
      }}
      onClick={onClick}
      data-cursor
    >
      <PhotoCard src={`${B}photos/${photo.f}`} title={photo.t} cat={photo.cat} bw fill />
    </motion.div>
  )
}

function PhotoCard({ src, title, cat, bw=false, fill=false }) {
  const [hov, sH] = useState(false)
  return (
    <div
      onMouseEnter={() => sH(true)} onMouseLeave={() => sH(false)}
      style={{ position:'relative', width:'100%', height: fill ? '100%' : 'auto', overflow:'hidden' }}
    >
      <img src={src} alt={title} loading="lazy"
        style={{
          width:'100%', height: fill ? '100%' : 'auto',
          objectFit:'cover', display:'block',
          filter: bw && !hov ? 'grayscale(100%)' : 'grayscale(0%)',
          transform: hov ? 'scale(1.06)' : 'scale(1)',
          transition:'filter 0.55s ease, transform 0.55s ease',
        }}
      />
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(to top, rgba(13,13,13,0.75) 0%, transparent 55%)',
        opacity: hov ? 1 : 0, transition:'opacity 0.35s',
        display:'flex', flexDirection:'column', justifyContent:'flex-end',
        padding:'1rem',
      }}>
        <p style={{ fontFamily:"'Playfair Display',serif", fontStyle:'italic', fontSize:'0.95rem', color:'#F2EDE4', margin:0 }}>{title}</p>
        <p style={{ fontFamily:"'Josefin Sans'", fontSize:'0.55rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#D4291A', margin:'0.2rem 0 0' }}>{cat}</p>
      </div>
    </div>
  )
}

/* ─── About — dark, bold, centered ──────────────────────── */
function About() {
  return (
    <section id="about" style={{ background:'#0D0D0D', padding:'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,4rem)' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
        <R>
          <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'3rem' }}>
            03 — À Propos
          </p>
        </R>

        {/* Big centered quote */}
        <R delay={0.1}>
          <blockquote style={{
            fontFamily:"'Playfair Display',serif", fontStyle:'italic',
            fontSize:'clamp(1.6rem,3.5vw,3rem)', fontWeight:400,
            color:'#F2EDE4', lineHeight:1.4, textAlign:'center',
            maxWidth:'860px', margin:'0 auto 5rem',
            borderLeft:'none', padding:0,
          }}>
            <span style={{ fontSize:'5rem', lineHeight:0, color:'#D4291A', verticalAlign:'-2rem', fontStyle:'normal' }}>"</span>
            Allo, je m'appelle DORILAS Daryl et si tu lis ceci, c'est que je suis certainement la personne qu'il te faut. Prenons le temps de nous rencontrer autour d'un café.
            <span style={{ fontSize:'5rem', lineHeight:0, color:'#D4291A', verticalAlign:'-2rem', fontStyle:'normal' }}>"</span>
          </blockquote>
        </R>

        {/* Two-column layout */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap:'clamp(3rem,5vw,6rem)', alignItems:'center' }}>
          <R delay={0.15}>
            <div style={{ position:'relative', aspectRatio:'3/4', overflow:'hidden' }}>
              <img src={`${B}photos/p1010953.webp`} alt="Daryl" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'center top', filter:'grayscale(20%)' }} />
              {/* Red corner accent */}
              <div style={{ position:'absolute', bottom:0, left:0, width:'3rem', height:'3rem', background:'#D4291A' }} />
              <div style={{ position:'absolute', top:'1rem', right:'1rem', background:'rgba(13,13,13,0.8)', padding:'0.5rem 1rem', backdropFilter:'blur(8px)' }}>
                <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.55rem', letterSpacing:'0.25em', color:'#D4291A', textTransform:'uppercase' }}>©viewbydaryl</span>
              </div>
            </div>
          </R>

          <div>
            <R delay={0.2}>
              <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'clamp(0.88rem,1.3vw,0.95rem)', color:'#8A8278', lineHeight:1.85, marginBottom:'1.5rem' }}>
                Je suis photographe et je crois que chaque être humain mérite d'être capturé sous sa plus belle lumière — celle qui révèle son essence, son histoire, sa singularité.
              </p>
            </R>
            <R delay={0.3}>
              <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'clamp(0.88rem,1.3vw,0.95rem)', color:'#8A8278', lineHeight:1.85, marginBottom:'3rem' }}>
                Basé à Lyon, je travaille sur des projets de portraits, mode urbaine, corporate et événements. Chaque séance est une collaboration unique, construite autour de ta vision.
              </p>
            </R>

            {/* Stats */}
            <R delay={0.35}>
              <div style={{ display:'flex', gap:'3rem', marginBottom:'3rem', paddingTop:'2rem', borderTop:'1px solid rgba(242,237,228,0.08)' }}>
                {[['52+','Sessions'], ['Lyon','Basé'], ['∞','Visions']].map(([n, l]) => (
                  <div key={l}>
                    <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'2.2rem', fontWeight:900, color:'#D4291A', margin:0, lineHeight:1 }}>{n}</p>
                    <p style={{ fontFamily:"'Josefin Sans'", fontSize:'0.6rem', fontWeight:100, letterSpacing:'0.2em', textTransform:'uppercase', color:'#5A5450', marginTop:'0.3rem' }}>{l}</p>
                  </div>
                ))}
              </div>
            </R>

            <R delay={0.45}>
              <RedBtn onClick={() => scrollTo('contact')}>Prendre contact →</RedBtn>
            </R>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Film Strip — all 52 photos draggable ───────────────── */
function FilmStrip() {
  const outer = useRef(null)
  const inner = useRef(null)
  const x = useMotionValue(0)
  const smoothX = useSpring(x, { stiffness:80, damping:18 })
  const [isDragging, setIsDragging] = useState(false)
  const [bounds, setBounds] = useState({ left: -9999, right: 0 })

  useEffect(() => {
    const calc = () => {
      if (outer.current && inner.current) {
        const outerW = outer.current.offsetWidth
        const innerW = inner.current.scrollWidth
        setBounds({ left: -(innerW - outerW), right: 0 })
      }
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])

  return (
    <section id="filmstrip" style={{ background:'#F2EDE4', padding:'clamp(5rem,10vw,9rem) 0', overflow:'hidden' }}>
      <div style={{ padding:'0 clamp(1.5rem,5vw,4rem)', marginBottom:'3rem' }}>
        <R>
          <div style={{ display:'flex', alignItems:'flex-end', gap:'2rem', flexWrap:'wrap' }}>
            <div>
              <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'0.5rem' }}>Film Roll — 52 photos</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:900, color:'#0D0D0D', margin:0, letterSpacing:'-0.02em' }}>
                Toutes les <span style={{ fontStyle:'italic', color:'#D4291A' }}>images</span>
              </h2>
            </div>
            <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'0.82rem', color:'#8A8278', lineHeight:1.6, maxWidth:'300px', paddingBottom:'0.3rem' }}>
              Glissez horizontalement pour explorer l'intégralité du portfolio — couleur au survol.
            </p>
          </div>
        </R>
      </div>

      <div ref={outer} style={{ overflow:'hidden', cursor: isDragging ? 'grabbing' : 'grab' }}>
        <motion.div
          ref={inner}
          drag="x"
          dragConstraints={bounds}
          dragElastic={0.05}
          style={{ x: smoothX, display:'flex', gap:'6px', padding:'0 clamp(1.5rem,5vw,4rem)', width:'max-content' }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={() => setIsDragging(false)}
        >
          {ALL_PHOTOS.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity:0, y:20 }}
              whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }}
              transition={{ delay: (i % 8) * 0.05, duration:0.5 }}
              style={{ flexShrink:0, width:'clamp(160px,22vw,260px)', height:'clamp(220px,32vw,360px)', overflow:'hidden', position:'relative' }}
            >
              {/* Frame number */}
              <div style={{ position:'absolute', top:0, left:0, right:0, height:'24px', background:'#0D0D0D', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 0.5rem', zIndex:2 }}>
                <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.5rem', letterSpacing:'0.15em', color:'rgba(242,237,228,0.4)' }}>{String(i+1).padStart(2,'0')}</span>
                <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.45rem', letterSpacing:'0.1em', color:'#D4291A', textTransform:'uppercase' }}>{p.cat}</span>
              </div>
              <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'24px', background:'#0D0D0D', zIndex:2 }}>
                <div style={{ height:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'4px' }}>
                  {[...Array(8)].map((_,j) => (
                    <div key={j} style={{ width:'18px', height:'10px', border:'1px solid rgba(242,237,228,0.15)', borderRadius:'1px' }} />
                  ))}
                </div>
              </div>
              <img src={`${B}photos/${p.f}`} alt={p.t} loading="lazy"
                style={{
                  width:'100%', height:'100%', objectFit:'cover',
                  paddingTop:'24px', paddingBottom:'24px',
                  display:'block', boxSizing:'border-box',
                  filter:'grayscale(100%)', transition:'filter 0.5s',
                }}
                onMouseEnter={e => e.target.style.filter='grayscale(0%)'}
                onMouseLeave={e => e.target.style.filter='grayscale(100%)'}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Sessions ───────────────────────────────────────────── */
const SESS = [
  {
    n:'Séance Portrait', dur:'1h — Studio / Extérieur', price:'Sur devis', icon:'I',
    d:"Une séance intime pour capturer votre personnalité, votre regard. Idéal pour un portrait professionnel ou un shooting personnel.",
    inc:['10 photos retouchées','Galerie privée','Haute résolution','Retouche professionnelle'],
  },
  {
    n:'Mode & Urbaine', dur:'2–3h — En ville', price:'Sur devis', icon:'II',
    d:"La ville devient votre décor. Architectures, lumières urbaines, atmosphères. Direction artistique incluse.",
    inc:['20 photos retouchées','Repérage inclus','Direction artistique','Galerie privée','Haute résolution'],
    star:true,
  },
  {
    n:'Événement', dur:'Demi-journée / Journée', price:'Sur devis', icon:'III',
    d:"Baby shower, anniversaire, mariage, corporate. Couverture complète avec discrétion et sensibilité.",
    inc:['Couverture complète','Galerie privée','Haute résolution','Livraison sous 7 jours'],
  },
]

function Sessions({ onBook }) {
  return (
    <section id="sessions" style={{ background:'#F2EDE4', padding:'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,4rem)', borderTop:'1px solid rgba(13,13,13,0.08)' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto' }}>
        <R>
          <div style={{ marginBottom:'clamp(3rem,5vw,4.5rem)' }}>
            <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'0.5rem' }}>04 — Tarifs</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.5rem,5vw,4.5rem)', fontWeight:900, color:'#0D0D0D', margin:0, letterSpacing:'-0.02em' }}>
              Nos <span style={{ fontStyle:'italic', color:'#D4291A' }}>Sessions</span>
            </h2>
          </div>
        </R>

        {/* Horizontal band cards */}
        <div style={{ display:'flex', flexDirection:'column', gap:'1px' }}>
          {SESS.map((s, i) => (
            <R key={s.n} delay={i * 0.1}>
              <SessionBand s={s} onBook={onBook} idx={i} />
            </R>
          ))}
        </div>
      </div>
    </section>
  )
}

function SessionBand({ s, onBook, idx }) {
  const [open, setOpen] = useState(false)
  const [hov, sH] = useState(false)
  return (
    <div
      onMouseEnter={() => sH(true)} onMouseLeave={() => sH(false)}
      style={{
        background: hov ? '#0D0D0D' : '#F2EDE4',
        border:'1px solid rgba(13,13,13,0.12)',
        transition:'background 0.35s',
        overflow:'hidden',
      }}
    >
      {/* Band header — always visible */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display:'grid',
          gridTemplateColumns:'80px 1fr auto auto',
          gap:'2rem',
          alignItems:'center',
          padding:'clamp(1.2rem,2.5vw,1.8rem) clamp(1.5rem,3vw,2.5rem)',
          cursor:'pointer',
        }}
      >
        {/* Roman numeral */}
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'2rem', fontWeight:900, fontStyle:'italic', color: hov ? 'rgba(212,41,26,0.3)' : 'rgba(13,13,13,0.12)', transition:'color 0.35s', userSelect:'none' }}>{s.icon}</span>
        {/* Name */}
        <div>
          <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(1.1rem,2vw,1.5rem)', fontWeight:700, color: hov ? '#F2EDE4' : '#0D0D0D', transition:'color 0.35s', margin:0 }}>{s.n}</p>
          <p style={{ fontFamily:"'Josefin Sans'", fontSize:'0.65rem', fontWeight:100, letterSpacing:'0.15em', textTransform:'uppercase', color: hov ? '#D4291A' : '#8A8278', transition:'color 0.35s', margin:'0.2rem 0 0' }}>{s.dur}</p>
        </div>
        {/* Price */}
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:700, color:'#D4291A' }}>{s.price}</span>
        {/* Toggle */}
        <motion.span animate={{ rotate: open ? 45 : 0 }} transition={{ duration:0.3 }}
          style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.5rem', color: hov ? '#F2EDE4' : '#0D0D0D', transition:'color 0.35s', width:'24px', textAlign:'center', lineHeight:1 }}>
          +
        </motion.span>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }}
            transition={{ duration:0.4, ease:[0.22,1,0.36,1] }}
            style={{ overflow:'hidden' }}
          >
            <div style={{
              padding:'0 clamp(1.5rem,3vw,2.5rem) clamp(1.5rem,2.5vw,2rem)',
              paddingLeft:'calc(80px + clamp(1.5rem,3vw,2.5rem) + 2rem)',
              borderTop:`1px solid ${hov ? 'rgba(242,237,228,0.08)' : 'rgba(13,13,13,0.08)'}`,
              display:'grid', gridTemplateColumns:'1fr auto', gap:'3rem', alignItems:'end',
            }}>
              <div>
                <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'0.88rem', color: hov ? '#8A8278' : '#6A6460', lineHeight:1.8, marginBottom:'1.2rem' }}>{s.d}</p>
                <ul style={{ listStyle:'none', padding:0, display:'flex', flexWrap:'wrap', gap:'0.5rem 1.5rem' }}>
                  {s.inc.map(inc => (
                    <li key={inc} style={{ fontFamily:"'Josefin Sans'", fontSize:'0.65rem', fontWeight:300, letterSpacing:'0.1em', color:'#D4291A', display:'flex', alignItems:'center', gap:'0.4rem' }}>
                      <span style={{ fontSize:'0.5rem' }}>■</span>{inc}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={onBook}
                style={{
                  background:'#D4291A', color:'#fff',
                  border:'none', padding:'0.8rem 2rem',
                  fontFamily:"'Josefin Sans'", fontSize:'0.65rem', fontWeight:400,
                  letterSpacing:'0.22em', textTransform:'uppercase', whiteSpace:'nowrap',
                  transition:'background 0.25s',
                }}
                onMouseEnter={e => e.currentTarget.style.background='#B31E10'}
                onMouseLeave={e => e.currentTarget.style.background='#D4291A'}
              >
                Réserver
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── Booking ────────────────────────────────────────────── */
function Booking() {
  const [form, setForm] = useState({ nom:'', email:'', tel:'', session:'', date:'', msg:'' })
  const [done, setDone] = useState(false)
  const [errs, setErrs] = useState({})

  const set = (k, v) => { setForm(f => ({...f,[k]:v})); setErrs(e => ({...e,[k]:undefined})) }

  const submit = e => {
    e.preventDefault()
    const err = {}
    if (!form.nom.trim()) err.nom='Requis'
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) err.email='Email invalide'
    if (!form.session) err.session='Requis'
    if (Object.keys(err).length) { setErrs(err); return }
    setDone(true)
  }

  return (
    <section id="booking" style={{ background:'#0D0D0D', padding:'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,4rem)', position:'relative', overflow:'hidden' }}>
      {/* Big BG number */}
      <div style={{ position:'absolute', right:'-2rem', top:'50%', transform:'translateY(-50%)', fontFamily:"'Playfair Display',serif", fontSize:'clamp(12rem,20vw,22rem)', fontWeight:900, color:'rgba(212,41,26,0.04)', lineHeight:1, pointerEvents:'none', userSelect:'none' }}>05</div>

      <div style={{ maxWidth:'720px', margin:'0 auto', position:'relative', zIndex:1 }}>
        <R>
          <div style={{ marginBottom:'clamp(3rem,5vw,4rem)' }}>
            <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'0.5rem' }}>05 — Votre Séance</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2.5rem,5vw,4.5rem)', fontWeight:900, fontStyle:'italic', color:'#F2EDE4', margin:0, letterSpacing:'-0.02em' }}>
              Réser<span style={{ color:'#D4291A' }}>vation</span>
            </h2>
          </div>
        </R>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.form key="form" initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }}
              transition={{ duration:0.5 }} onSubmit={submit}>
              <R>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'1rem', marginBottom:'1rem' }}>
                  <BkField label="Prénom & Nom *" err={errs.nom}>
                    <input placeholder="DORILAS Daryl" value={form.nom} onChange={e => set('nom', e.target.value)} style={bkInput(!!errs.nom)} />
                  </BkField>
                  <BkField label="Email *" err={errs.email}>
                    <input type="email" placeholder="daryl@example.com" value={form.email} onChange={e => set('email', e.target.value)} style={bkInput(!!errs.email)} />
                  </BkField>
                </div>
              </R>
              <R delay={0.08}>
                <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:'1rem', marginBottom:'1rem' }}>
                  <BkField label="Téléphone">
                    <input placeholder="+33 6 00 00 00 00" value={form.tel} onChange={e => set('tel', e.target.value)} style={bkInput(false)} />
                  </BkField>
                  <BkField label="Type de séance *" err={errs.session}>
                    <select value={form.session} onChange={e => set('session', e.target.value)} style={{ ...bkInput(!!errs.session), appearance:'none' }}>
                      <option value="">Choisir une formule</option>
                      <option value="portrait">Portrait</option>
                      <option value="mode">Mode & Urbaine</option>
                      <option value="evenement">Événement</option>
                      <option value="corporate">Corporate</option>
                      <option value="autre">Sur mesure</option>
                    </select>
                  </BkField>
                </div>
              </R>
              <R delay={0.16}>
                <div style={{ marginBottom:'1rem' }}>
                  <BkField label="Date souhaitée">
                    <input type="date" value={form.date} onChange={e => set('date', e.target.value)} style={bkInput(false)} />
                  </BkField>
                </div>
              </R>
              <R delay={0.22}>
                <div style={{ marginBottom:'2rem' }}>
                  <BkField label="Votre vision">
                    <textarea placeholder="Décrivez votre projet, ambiance, inspirations…" value={form.msg} onChange={e => set('msg', e.target.value)} rows={4} style={{ ...bkInput(false), resize:'vertical', minHeight:'100px' }} />
                  </BkField>
                </div>
              </R>
              <R delay={0.28}>
                <RedBtn type="submit" full>Envoyer ma demande →</RedBtn>
                <p style={{ fontFamily:"'Josefin Sans'", fontSize:'0.65rem', fontWeight:100, letterSpacing:'0.08em', color:'rgba(242,237,228,0.2)', marginTop:'0.8rem', textAlign:'center' }}>
                  Réponse garantie sous 24–48h
                </p>
              </R>
            </motion.form>
          ) : (
            <motion.div key="done" initial={{ opacity:0, scale:0.95 }} animate={{ opacity:1, scale:1 }}
              transition={{ duration:0.6 }} style={{ textAlign:'center', padding:'4rem 2rem' }}>
              <div style={{ width:'64px', height:'64px', border:'2px solid #D4291A', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 2rem', fontSize:'1.5rem', color:'#D4291A' }}>✓</div>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'2.2rem', fontWeight:700, fontStyle:'italic', color:'#F2EDE4', margin:'0 0 1rem' }}>Message envoyé !</h3>
              <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'0.88rem', color:'#6A6460', lineHeight:1.7, maxWidth:'380px', margin:'0 auto 2rem' }}>
                Merci {form.nom.split(' ')[0]} ! Je vous reviens très vite pour organiser notre rencontre.
              </p>
              <OutBtn onClick={() => { setDone(false); setForm({ nom:'', email:'', tel:'', session:'', date:'', msg:'' }) }}>
                Nouvelle demande
              </OutBtn>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

const bkInput = err => ({
  width:'100%', padding:'0.85rem 1rem',
  background:'rgba(242,237,228,0.05)',
  border:`1px solid ${err ? 'rgba(212,41,26,0.6)' : 'rgba(242,237,228,0.1)'}`,
  color:'#F2EDE4', fontFamily:"'Inter',sans-serif", fontWeight:300, fontSize:'0.88rem',
  outline:'none', boxSizing:'border-box', transition:'border-color 0.3s',
})

function BkField({ label, err, children }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'0.4rem' }}>
      <label style={{ fontFamily:"'Josefin Sans'", fontSize:'0.6rem', fontWeight:300, letterSpacing:'0.2em', textTransform:'uppercase', color: err ? '#D4291A' : 'rgba(242,237,228,0.35)' }}>
        {label}{err && <span style={{ marginLeft:'0.5rem', textTransform:'none', letterSpacing:0 }}>{err}</span>}
      </label>
      {children}
    </div>
  )
}

/* ─── Contact ────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" style={{ background:'#F2EDE4', padding:'clamp(5rem,10vw,9rem) clamp(1.5rem,5vw,4rem)', borderTop:'4px solid #D4291A' }}>
      <div style={{ maxWidth:'1000px', margin:'0 auto' }}>
        <R>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(3rem,6vw,8rem)', alignItems:'start' }}>
            <div>
              <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.65rem', letterSpacing:'0.4em', textTransform:'uppercase', color:'#D4291A', marginBottom:'1rem' }}>06 — Contact</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(2rem,4vw,3.5rem)', fontWeight:900, color:'#0D0D0D', margin:'0 0 2rem', letterSpacing:'-0.02em', lineHeight:1.1 }}>
                Travaillons<br /><span style={{ fontStyle:'italic', color:'#D4291A' }}>ensemble.</span>
              </h2>
              <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'0.9rem', color:'#6A6460', lineHeight:1.8, marginBottom:'2.5rem' }}>
                Prenons le temps de nous rencontrer et de parler de ton projet autour d'un café. Je suis toujours ouvert aux nouvelles collaborations.
              </p>
              <RedBtn onClick={() => scrollTo('booking')}>Réserver une séance</RedBtn>
            </div>

            <div style={{ paddingTop:'3.5rem' }}>
              {[
                { icon:'@', label:'Instagram', val:'@viewbydaryl', href:'https://instagram.com/viewbydaryl' },
                { icon:'✉', label:'Email', val:'dorilas.daryl@gmail.com', href:'mailto:dorilas.daryl@gmail.com' },
                { icon:'◉', label:'Basé à', val:'Lyon, France', href:null },
              ].map((c, i) => (
                <motion.div key={c.label} initial={{ opacity:0, x:20 }} whileInView={{ opacity:1, x:0 }}
                  viewport={{ once:true }} transition={{ delay: i*0.1, duration:0.6 }}
                  style={{ display:'flex', gap:'1.5rem', alignItems:'center', padding:'1.2rem 0', borderBottom:'1px solid rgba(13,13,13,0.08)' }}
                >
                  <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:900, color:'#D4291A', width:'24px', textAlign:'center', flexShrink:0 }}>{c.icon}</span>
                  <div>
                    <p style={{ fontFamily:"'Josefin Sans'", fontSize:'0.55rem', fontWeight:100, letterSpacing:'0.25em', textTransform:'uppercase', color:'#8A8278', margin:0 }}>{c.label}</p>
                    {c.href ? (
                      <a href={c.href} target={c.href.startsWith('http')?'_blank':'_self'} rel="noreferrer"
                        style={{ fontFamily:"'Inter'", fontWeight:400, fontSize:'0.9rem', color:'#0D0D0D', textDecoration:'none', transition:'color 0.2s' }}
                        onMouseEnter={e => e.target.style.color='#D4291A'}
                        onMouseLeave={e => e.target.style.color='#0D0D0D'}
                      >{c.val}</a>
                    ) : (
                      <p style={{ fontFamily:"'Inter'", fontWeight:300, fontSize:'0.9rem', color:'#3A3530', margin:0 }}>{c.val}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </R>
      </div>
    </section>
  )
}

/* ─── Footer ─────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background:'#0D0D0D', padding:'2rem clamp(1.5rem,5vw,4rem)', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'1rem' }}>
      <div style={{ display:'flex', alignItems:'baseline', gap:'0.3rem' }}>
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'0.95rem', fontWeight:900, fontStyle:'italic', color:'#F2EDE4' }}>view</span>
        <span style={{ fontFamily:"'Josefin Sans'", fontSize:'0.5rem', fontWeight:100, letterSpacing:'0.3em', color:'#D4291A', alignSelf:'center', textTransform:'uppercase' }}>by</span>
        <span style={{ fontFamily:"'Playfair Display',serif", fontSize:'0.95rem', fontWeight:900, color:'#D4291A' }}>DARYL</span>
      </div>
      <p style={{ fontFamily:"'Josefin Sans'", fontWeight:100, fontSize:'0.6rem', letterSpacing:'0.15em', color:'rgba(242,237,228,0.25)', margin:0 }}>
        © {new Date().getFullYear()} DORILAS Daryl — Tous droits réservés
      </p>
      <a href="https://instagram.com/viewbydaryl" target="_blank" rel="noreferrer"
        style={{ fontFamily:"'Josefin Sans'", fontWeight:300, fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'rgba(242,237,228,0.35)', textDecoration:'none', transition:'color 0.2s' }}
        onMouseEnter={e => e.target.style.color='#D4291A'}
        onMouseLeave={e => e.target.style.color='rgba(242,237,228,0.35)'}
      >
        Instagram ↗
      </a>
    </footer>
  )
}

/* ─── App ────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <Hero />
      <Marquee />
      <Portfolio />
      <About />
      <FilmStrip />
      <Sessions onBook={() => scrollTo('booking')} />
      <Booking />
      <Contact />
      <Footer />
    </>
  )
}
