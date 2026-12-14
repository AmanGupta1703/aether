import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react'
import { retreats } from './collection'
import { Brand, Overlay, Reveal } from './ui'

const address = 'stays@aether.retreats'

function Draft({subject, body, close}: {subject:string, body:string, close: () => void}) {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText('To: ' + address + '\nSubject: ' + subject + '\n\n' + body)
      setStatus('Copied')
    } catch {
      setStatus('Select the text above to copy it manually.')
    }
  }
  return (
    <Overlay className="draft" name="Review your enquiry" close={close}>
      <div className="draft-inner">
        <h2>Your <em>enquiry</em></h2>
        <p>Review your draft, then open your email app to send it.</p>
        <div className="draft-content">
          <p>To: {address}</p>
          <p>Subject: {subject}</p>
          <p>{body}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a className="pill dark-button" href={'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)}>
            Open email app <ArrowUpRight size={18} />
          </a>
          <button className="text-link" type="button" onClick={copy}>
            {status === 'Copied' ? <>Copied <Check size={17}/></> : <>Copy draft <Copy size={16}/></>}
          </button>
        </div>
        <span role="status" className={status === 'Copied' ? 'sr-only' : ''}>{status}</span>
      </div>
    </Overlay>
  )
}

export function Contact({ preference, setPreference }: {preference: string, setPreference: (house: string) => void}) {
  const [draft, setDraft] = useState<{subject: string, body: string} | null>(null)
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const message = String(data.get('message')).trim()
    const subject = 'Stay enquiry' + (preference ? ' — ' + preference : '')
    const greeting = preference ? 'I’m interested in staying at ' + preference + '.' : 'I’d like to plan a stay with AETHER.'
    setDraft({subject, body: ['Hello AETHER,', greeting, message, name + '\n' + data.get('email')].filter(Boolean).join('\n\n')})
  }

  return (
    <footer id="contact">
      <section aria-labelledby="contact-heading" className="section">
        <Reveal className="contact-layout grid">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-heading">Plan your <em>stay.</em></h2>
            <p className="prose">Tell us when you’d like to visit and who you’re bringing. We’ll help you choose a house and arrange the details of your stay.</p>
            <a className="text-link" href={'mailto:' + address}>{address} <ArrowUpRight size={18}/></a>
          </div>
          <form onSubmit={prepare}>
            <div className="grid sm:grid-cols-2 gap-x-8">
              <label>Your name<input type="text" name="name" required maxLength={90} autoComplete="name" pattern=".*\S.*" /></label>
              <label>Email address<input type="email" name="email" required maxLength={150} autoComplete="email" /></label>
            </div>
            <label>Preferred retreat
              <span className="relative block">
                <select name="retreat" value={preference} onChange={e => setPreference(e.target.value)}>
                  <option value="">Help me choose</option>
                  {retreats.map(house => <option key={house.id} value={house.name}>{house.name} — {house.location}</option>)}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0" size={18}/>
              </span>
            </label>
            <label>Stay details <span className="optional">(optional)</span>
              <textarea name="message" maxLength={650} rows={3} placeholder="Preferred dates, number of guests, special requests…" />
            </label>
            <button className="pill prepare" type="submit">Prepare enquiry <ArrowUpRight size={18}/></button>
          </form>
        </Reveal>
      </section>
      <div className="footer-line flex items-center justify-between">
        <Brand />
        <p>© {new Date().getFullYear()} AETHER</p>
        <a className="inline-flex items-center gap-3" href="#home">Back to top <ArrowUp size={16}/></a>
      </div>
      {draft && <Draft {...draft} close={() => setDraft(null)} />}
    </footer>
  )
}
