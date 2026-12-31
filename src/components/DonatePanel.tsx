import Link from 'next/link'

export function DonatePanel({ text }: { text: string }) {
  return (
    <section className="section donate-close" aria-labelledby="donate-cta">
      <div className="container">
        <div className="donate-panel">
          <h2 id="donate-cta" className="donate-panel__text">
            {text}
          </h2>
          <Link href="/donate" className="btn btn--donate btn--lg">
            Donasi
          </Link>
        </div>
      </div>
    </section>
  )
}
