import { useState } from 'react'
import { motion } from 'motion/react'
import { Maximize2 } from 'lucide-react'
import { photos, retreats, count, loop, type Photo } from './collection'
import { Arrows, ease, Overlay, Reveal, useSwipe } from './ui'

const filters = ['All', ...retreats.map(house => house.name)]
// Alternate the scale and orientation of the opening sequence.
const sequence = [4, 6, 2, 5, 0, 7, 3, 1, 8].map(i => photos[i])

function Viewer({ images, initial, close }: {images: Photo[], initial: number, close: () => void}) {
  const [index, setIndex] = useState(initial)
  const step = (amount: number) => setIndex(i => loop(i + amount, images.length))
  const swipe = useSwipe(step)
  const shot = images[index]
  return (
    <Overlay name="Photo viewer" close={close} className="viewer" step={step}>
      <p className="viewer-count">{count(index + 1)} &nbsp; / &nbsp; {count(images.length)}</p>
      <div className="viewer-image flex items-center justify-center" {...swipe}>
        <motion.img key={shot.src} alt={shot.alt} src={shot.src} className="size-full object-contain"
          initial={{opacity:0.2, scale:0.985}} animate={{opacity:1, scale:1}}
          transition={{duration:0.5, ease}} />
      </div>
      <div className="viewer-footer flex items-center justify-between">
        <div aria-live="polite"><p>{shot.caption}</p><small>{shot.house.name}</small></div>
        <Arrows step={step} label="photo" />
      </div>
    </Overlay>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [start, setStart] = useState(0)
  const [viewer, setViewer] = useState<number | null>(null)
  const [direction, setDirection] = useState(1)
  const images = filter === 'All' ? sequence : photos.filter(p => p.house.name === filter)
  const step = (value: number) => {
    setDirection(value)
    setStart(i => loop(i + value, images.length))
  }
  const swipe = useSwipe(step)
  return (
    <section id="gallery" className="gallery section" aria-labelledby="gallery-heading">
      <Reveal>
        <div className="gallery-head flex flex-wrap items-center justify-between">
          <h2 id="gallery-heading">The <em>gallery</em></h2>
          <div className="filters flex" role="group" aria-label="Filter photos by retreat">
            {filters.map(key => <button key={key} aria-pressed={key === filter}
              onClick={() => {setFilter(key); setDirection(1); setStart(0)}}>{key}</button>)}
          </div>
        </div>
        <div className="gallery-views grid" {...swipe}>
          {[0,1,2].map(offset => {
            const index = loop(start + offset, images.length)
            const image = images[index]
            return (
              <button className="gallery-tile relative overflow-hidden text-left" key={offset}
                onClick={() => setViewer(index)} aria-label={'Enlarge ' + image.caption + ', ' + image.house.name}>
                <motion.div className="size-full" key={image.src} initial={{opacity:0.25, x:direction*24}}
                  animate={{opacity:1,x:0}} transition={{duration:0.7,ease,delay:offset*0.055}}>
                  <img className="size-full object-cover" loading="lazy" src={image.src} alt={image.alt} />
                </motion.div>
                <span className="circle expand absolute"><Maximize2 /></span>
              </button>
            )
          })}
        </div>
        <div className="gallery-foot flex items-center justify-between">
          <div className="flex items-center">
            <p aria-hidden="true">{count(start + 1)} &nbsp; / &nbsp; {count(images.length)}</p>
            <p aria-live="polite">{images[start].caption}<span>{images[start].house.name}</span></p>
          </div>
          <Arrows step={step} label="gallery view"/>
        </div>
      </Reveal>
      {viewer !== null && <Viewer images={images} initial={viewer} close={() => setViewer(null)}/>}
    </section>
  )
}
