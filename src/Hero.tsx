import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { retreats, count, loop, housePhotos, type Retreat } from './collection'
import { Arrows, Brand, ease, Overlay, useSwipe } from './ui'

const links = ['Retreats', 'Gallery', 'About', 'Contact']

function Header() {
  const [menu, setMenu] = useState(false)
  const nav = links.map(section =>
    <a key={section} href={'#' + section.toLowerCase()} className="nav-link"
      onClick={() => setMenu(false)}>{section}</a>
  )

  return (
    <header className="site-header absolute inset-x-0 top-0 z-10 flex items-center justify-between">
      <Brand />
      <nav aria-label="Main" className="desktop-nav absolute left-1/2 flex -translate-x-1/2 items-center">{nav}</nav>
      <div className="flex items-center gap-5">
        <a className="pill enquire" href="#contact">Enquire <ArrowUpRight size={18}/></a>
        <button className="menu-toggle" onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu}>
          <span /><span />
        </button>
      </div>
      {menu && (
        <Overlay className="menu" name="Navigation" close={() => setMenu(false)}>
          <motion.nav aria-label="Mobile" initial={{opacity: 0, y: 20}} animate={{opacity:1, y: 0}}
            transition={{duration: 0.55, ease}} className="flex flex-col">{nav}</motion.nav>
          <a className="eyebrow" href="#home" onClick={() => setMenu(false)}>Aether</a>
        </Overlay>
      )}
    </header>
  )
}

export default function Hero({ onSelect }: {onSelect: (house: Retreat) => void}) {
  const [index, setIndex] = useState(0)
  const current = retreats[index]
  const step = (n: number) => setIndex(i => loop(i + n, retreats.length))
  const swipe = useSwipe(step)
  const container = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: container, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section id="home" ref={container} className="hero relative isolate flex flex-col justify-center overflow-hidden"
      aria-label="Featured retreats" aria-roledescription="carousel" {...swipe}
      onKeyDown={event => {
        if (event.target instanceof Element && event.target.closest('dialog')) return
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}>
      <Header />
      <motion.div className="hero-media absolute inset-0 -z-10" style={{ y: reduced ? 0 : y }}>
        {retreats.map((house, i) => {
          const photo = housePhotos(house)[0]
          return (
            <motion.img key={house.id} className={'hero-image absolute inset-0 size-full object-cover ' + house.id}
              aria-hidden={i !== index} alt={photo.alt} src={photo.src} fetchPriority={i === 0 ? 'high' : 'low'}
              initial={false} animate={{opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.055}}
              transition={{opacity:{ duration: 0.85 }, scale: {duration: 2.4, ease}}}
            />
          )
        })}
        <div className={'shade shade-' + current.id} />
      </motion.div>

      <div className="hero-text">
        <motion.p className="eyebrow flex items-center" initial={{opacity:0, x:-12}} animate={{opacity:1, x:0}}
          transition={{duration:0.8, ease}}>Architectural retreats</motion.p>
        <h1>
          <span className="headline-line"><motion.span initial={{y:'92%'}} animate={{y:0}} transition={{duration:1.05, ease}}>Stillness,</motion.span></span>
          <span className="headline-line"><motion.em initial={{y:'95%'}} animate={{y:0}} transition={{duration:1.15, delay:0.09, ease}}>by design.</motion.em></span>
        </h1>
        <motion.div initial={{opacity:0, y:12}} animate={{opacity:1, y:0}} transition={{duration:0.85, ease, delay:0.3}}>
          <a className="pill explore" href="#retreats">Explore retreats <ArrowDown size={18}/></a>
        </motion.div>
      </div>

      <div className="hero-foot absolute inset-x-0 flex items-center justify-between">
        <div className="flex items-center hero-controls">
          <Arrows step={step} label="retreat" />
          <div className="pagination flex items-center" aria-hidden="true">
            <span>{count(index + 1)}</span>
            <div className="track">
              <motion.div animate={{ x: index * 100 + '%' }} transition={{ duration: 0.6, ease }} />
            </div>
            <span>{count(retreats.length)}</span>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <motion.button className="hero-property text-right" onClick={() => onSelect(current)}
            key={current.id} initial={{opacity:0, y:8}} animate={{opacity:1, y:0}} transition={{duration:0.55, ease}}
            aria-label={'View ' + current.name + ', ' + current.location}>
            <span className="property-name flex items-center justify-end">{current.name}<ArrowUpRight size={20}/></span>
            <span className="location flex items-center justify-end"><MapPin size={13}/>{current.location}</span>
          </motion.button>
        </div>
      </div>
    </section>
  )
}
