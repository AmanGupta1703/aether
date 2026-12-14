import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'
import { count, housePhotos, loop, retreats, type Retreat } from './collection'
import { Arrows, ease, Overlay, Reveal, useSwipe } from './ui'

type SelectProps = { onSelect: (house: Retreat) => void }

export function Retreats({ onSelect }: SelectProps) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(true)
  const house = retreats[active]
  const image = housePhotos(house)[1]

  return (
    <section id="retreats" className="section collection" aria-labelledby="collection-heading">
      <Reveal className="collection-layout grid items-center">
        <div className="collection-title">
          <p className="eyebrow">The collection</p>
          <h2 id="collection-heading">Our <em>retreats</em></h2>
        </div>
        <button className="feature relative block overflow-hidden" onClick={() => onSelect(house)}
          aria-label={'Explore ' + house.name}>
          <AnimatePresence initial={false}>
            <motion.img key={image.src} alt={image.alt} src={image.src} loading="lazy"
              className="absolute inset-0 size-full object-cover"
              initial={{clipPath:'inset(100% 0 0 0)', scale:1.055}}
              animate={{clipPath:'inset(0% 0 0 0)', scale:1}}
              exit={{opacity:0}} transition={{duration:0.75, ease}} />
          </AnimatePresence>
          <span className="feature-open circle absolute"><ArrowUpRight /></span>
        </button>
        <div className="retreat-index">
          {retreats.map((item, i) => {
            const expanded = active === i && open
            return (
              <div className="retreat-row" key={item.id}>
                <h3>
                  <button className="flex w-full items-center justify-between text-left"
                    aria-expanded={expanded} aria-controls={'summary-' + item.id}
                    onClick={() => { setActive(i); setOpen(!expanded) }}>
                    <span className="flex items-baseline"><span className="number">{count(i + 1)}</span>{item.name}</span>
                    {expanded ? <Minus size={21}/> : <Plus size={21}/>}
                  </button>
                </h3>
                <motion.div id={'summary-' + item.id} initial={false} aria-hidden={!expanded} inert={!expanded}
                  className="overflow-hidden" animate={{height:expanded?'auto':0, opacity:expanded?1:0}}
                  transition={{duration:0.48, ease}}>
                  <div className="summary">
                    <p className="eyebrow">{item.location}</p>
                    <p className="prose">{item.intro}</p>
                    <button onClick={() => onSelect(item)} className="text-link">View retreat <ArrowUpRight size={17}/></button>
                  </div>
                </motion.div>
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}

export function HouseDetails({house, close, enquire}: {
  house: Retreat, close: () => void, enquire: () => void
}) {
  const [index, setIndex] = useState(0)
  const views = housePhotos(house)
  const step = (n: number) => setIndex(i => loop(i+n, views.length))
  const swipe = useSwipe(step)
  const photo = views[index]
  return (
    <Overlay name={house.name} close={close} className="house-dialog" step={step}>
      <div className="details grid">
        <div className="detail-media relative overflow-hidden" {...swipe}>
          <motion.img alt={photo.alt} src={photo.src} key={photo.src}
            className="absolute inset-0 size-full object-cover" initial={{opacity:0.4, scale:1.04}}
            animate={{opacity:1,scale:1}} transition={{duration:0.65,ease}} />
          <div className="detail-controls absolute inset-x-0 bottom-0 flex items-center justify-between">
            <span aria-live="polite">{count(index+1)} &nbsp; / &nbsp; {count(views.length)}</span>
            <Arrows label="house photo" step={step} />
          </div>
        </div>
        <div className="detail-copy">
          <p className="eyebrow">{house.location}</p>
          <h2>{house.name}</h2>
          <ul className="flex flex-wrap">
            <li>{house.capacity}</li>
            <li>{house.rooms}</li>
            <li>{house.amenity}</li>
          </ul>
          <p className="prose">{house.story}</p>
          <p className="prose">{house.stay}</p>
          <button className="pill dark-button" onClick={enquire}>Enquire about a stay <ArrowUpRight size={18}/></button>
        </div>
      </div>
    </Overlay>
  )
}
