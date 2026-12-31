import Link from 'next/link'

import { EventCard, ProgramCard } from '@/components/Cards'
import { DonatePanel } from '@/components/DonatePanel'
import { GalleryGrid } from '@/components/GalleryGrid'
import { ArrowRight } from '@/components/icons'
import { JsonLd } from '@/components/JsonLd'
import { Photo } from '@/components/Photo'
import {
  countProgramsByCategory,
  getContactInfo,
  getFeaturedPrograms,
  getHomeGallery,
  getHomePage,
  getImpactStatistics,
  getLatestEvents,
  getProgramCategories,
  getSiteSettings,
} from '@/lib/data'
import { toGalleryItems } from '@/lib/gallery'
import { asDoc } from '@/lib/media'
import { pageMetadata } from '@/lib/seo'
import { absoluteUrl, DEFAULT_SITE_NAME } from '@/lib/site'

export const generateMetadata = () => pageMetadata({ path: '/' })

const DEFAULT_HEADLINE = 'Membina, mendidik, dan memberdayakan masyarakat.'
const DEFAULT_SUBHEADLINE =
  'Yayasan Daarul Ummahaat menjalankan program pendidikan, pembinaan yatim, dan kesejahteraan masyarakat.'
const DEFAULT_DONATION_TEXT =
  'Dukung misi kami dalam membina, mendidik, dan memberdayakan masyarakat.'

export default async function HomePageRoute() {
  const [home, settings, contact, categories, programs, stats, events, gallery] = await Promise.all(
    [
      getHomePage(),
      getSiteSettings(),
      getContactInfo(),
      getProgramCategories(),
      getFeaturedPrograms(6),
      getImpactStatistics(),
      getLatestEvents(3),
      getHomeGallery(8),
    ],
  )
  const counts = await countProgramsByCategory(categories)
  const siteName = settings.siteName || DEFAULT_SITE_NAME
  const heroImage = asDoc(home.hero?.image)
  // The starter upload is a labelled swatch. Use the illustration until an editor adds a photo.
  const isStarterImage =
    heroImage?.alt === 'Foto Utama Yayasan (Contoh)' &&
    /^hero-yayasan(?:-\d+)?\.jpg$/.test(heroImage.filename ?? '')

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'NonProfitOrganization',
          name: siteName,
          url: absoluteUrl('/'),
          logo: absoluteUrl('/brand/logo-emerald.png'),
          ...(contact.email ? { email: contact.email } : {}),
          ...(contact.phone ? { telephone: contact.phone } : {}),
          ...(contact.address ? { address: contact.address } : {}),
        }}
      />

      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__text">
            <h1 id="hero-title" className="title-xl">
              {home.hero?.headline || DEFAULT_HEADLINE}
            </h1>
            <p className="lead">{home.hero?.subheadline || DEFAULT_SUBHEADLINE}</p>
            <div className="actions">
              <Link href="/donate" className="btn btn--donate btn--lg">
                Donasi Sekarang
              </Link>
              <Link href="/programs" className="link-arrow">
                Lihat Program
              </Link>
            </div>
          </div>
          <figure className="hero-art">
            {heroImage?.url && !isStarterImage ? (
              <Photo
                media={heroImage}
                prefer="large"
                sizes="(min-width: 900px) 48vw, 100vw"
                priority
              />
            ) : (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/illustrations/belajar-640.webp"
                  srcSet="/illustrations/belajar-640.webp 640w, /illustrations/belajar-1200.webp 1200w"
                  sizes="(min-width: 900px) 48vw, 100vw"
                  alt="Seorang pendamping dan dua anak membaca buku bersama di teras."
                  width={1200}
                  height={800}
                  fetchPriority="high"
                />
                <figcaption>Ilustrasi kegiatan belajar bersama</figcaption>
              </>
            )}
          </figure>
        </div>
        {categories.length > 0 && (
          <nav className="container" aria-label="Kategori program">
            <ul className="category-index">
              {categories.map((category) => (
                <li key={category.id}>
                  <Link href={`/programs?category=${category.slug}`} data-category={category.slug}>
                    <span className="category-index__details">
                      <span className="category-index__name">{category.name}</span>
                      <span className="category-index__count">
                        {counts.get(category.id) ?? 0} program
                      </span>
                    </span>
                    <ArrowRight />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </section>

      <section className="section home-intro" aria-labelledby="about-title">
        <div className="container split">
          <h2 id="about-title" className="title-lg">
            Tentang kami
          </h2>
          <div className="stack">
            {home.aboutSummary && <p className="lead">{home.aboutSummary}</p>}
            <p>
              <Link href="/about" className="link-arrow">
                Pelajari Lebih Lanjut
              </Link>
            </p>
          </div>
        </div>
      </section>

      {programs.length > 0 && (
        <section className="section" aria-labelledby="programs-title">
          <div className="container">
            <div className="section__head">
              <h2 id="programs-title" className="title-lg">
                Program unggulan
              </h2>
              <Link href="/programs" className="link-arrow">
                Lihat semua program <ArrowRight />
              </Link>
            </div>
            <ul className="program-index">
              {programs.map((program) => (
                <li key={program.id}>
                  <ProgramCard program={program} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {stats.length > 0 && (
        <section className="section section--dark impact on-dark" aria-labelledby="impact-title">
          <div className="container">
            <h2 id="impact-title" className="title-lg">
              Dampak kami
            </h2>
            <ul className="stats">
              {stats.map((stat) => (
                <li key={stat.id} className="stat">
                  <div className="stat__value">{stat.value}</div>
                  <div className="stat__label">{stat.label}</div>
                  {stat.description && <div className="stat__desc">{stat.description}</div>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {events.length > 0 && (
        <section className="section" aria-labelledby="events-title">
          <div className="container">
            <div className="section__head">
              <h2 id="events-title" className="title-lg">
                Acara terbaru
              </h2>
              <Link href="/events" className="link-arrow">
                Lihat semua acara <ArrowRight />
              </Link>
            </div>
            <ul className="agenda-list">
              {events.map((event) => (
                <li key={event.id}>
                  <EventCard event={event} hijriAdjustment={settings.hijriDayAdjustment ?? 0} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="section section--mist" aria-labelledby="gallery-title">
          <div className="container">
            <div className="section__head">
              <h2 id="gallery-title" className="title-lg">
                Momen kebersamaan
              </h2>
              <Link href="/gallery" className="link-arrow">
                Lihat galeri <ArrowRight />
              </Link>
            </div>
            <GalleryGrid items={toGalleryItems(gallery)} />
          </div>
        </section>
      )}

      <DonatePanel text={home.donationCtaText || DEFAULT_DONATION_TEXT} />
    </>
  )
}
