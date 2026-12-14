import { useState } from 'react'
import { ArrowDown } from 'lucide-react'
import Hero from './Hero'
import { HouseDetails, Retreats } from './Retreats'
import Gallery from './Gallery'
import { Contact } from './Contact'
import { Reveal } from './ui'
import type { Retreat } from './collection'

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <Reveal className="about grid items-center">
        <div className="about-copy">
          <p className="eyebrow">About Aether</p>
          <h2 id="about-heading">A sense <br/><em>of place.</em></h2>
          <p className="prose">AETHER is a collection of three private homes. Each began with a day spent on an empty site, watching where the sun fell and listening to what carried on the wind.</p>
          <p className="prose">We work with local architects and craftspeople to build around what’s already there. In Milos, an old olive tree set the position of the courtyard. In Karuizawa, the gaps between cedars determined the width of the house.</p>
          <a className="text-link" href="#contact">Get in touch <ArrowDown size={17}/></a>
        </div>
        <figure>
          <img className="size-full object-cover" src="/images/aegean-1.webp" alt="Sunlight on hand-finished courtyard plaster and an earthenware vessel at Casa Selene" loading="lazy" />
          <figcaption>Casa Selene, Milos</figcaption>
        </figure>
      </Reveal>
    </section>
  )
}

export default function App() {
  const [selected, setSelected] = useState<Retreat | null>(null)
  const [preference, setPreference] = useState('')

  function enquire() {
    if (!selected) return
    setPreference(selected.name)
    setSelected(null)
    requestAnimationFrame(() => {
      window.location.hash = 'contact'
      document.getElementById('contact')?.scrollIntoView()
    })
  }

  return (
    <>
      <main>
        <Hero onSelect={setSelected} />
        <Retreats onSelect={setSelected} />
        <Gallery />
        <About />
        {selected && <HouseDetails house={selected} close={() => setSelected(null)} enquire={enquire} />}
      </main>
      <Contact preference={preference} setPreference={setPreference} />
    </>
  )
}
