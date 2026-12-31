import { hasRichText, RichText } from '@/components/RichText'
import { PageHead } from '@/components/PageHead'
import { Photo } from '@/components/Photo'
import { getFoundationProfile, getLegalDocuments } from '@/lib/data'
import { formatShortDate } from '@/lib/format'
import { asDoc } from '@/lib/media'
import { pageMetadata } from '@/lib/seo'

export const generateMetadata = async () => {
  const profile = await getFoundationProfile()
  return pageMetadata({
    title: 'Tentang Kami',
    description: profile.vision,
    path: '/about',
    seo: profile.seo,
  })
}

export default async function AboutPage() {
  const [profile, documents] = await Promise.all([getFoundationProfile(), getLegalDocuments()])
  const structureChart = asDoc(profile.organizationStructure?.chart)
  const photos = (profile.organizationPhotos ?? []).flatMap((item) => {
    const image = asDoc(item.image)
    return image ? [{ id: item.id ?? String(image.id), image, caption: item.caption }] : []
  })
  const values = profile.coreValues ?? []
  const anyContent =
    hasRichText(profile.profile) ||
    hasRichText(profile.history) ||
    Boolean(profile.vision) ||
    hasRichText(profile.mission) ||
    values.length > 0 ||
    hasRichText(profile.organizationStructure?.description) ||
    Boolean(structureChart) ||
    photos.length > 0 ||
    documents.length > 0

  return (
    <>
      <PageHead title="Tentang Kami" crumbs={[{ label: 'Tentang' }]} />

      {!anyContent && (
        <div className="section">
          <div className="container">
            <p className="empty">Informasi tentang yayasan sedang disiapkan.</p>
          </div>
        </div>
      )}

      {(hasRichText(profile.profile) || hasRichText(profile.history)) && (
        <section className="section" aria-labelledby="profil">
          <div className="container profile-spread">
            <h2 id="profil" className="title-lg">
              Profil dan sejarah
            </h2>
            <div className="profile-prose">
              <RichText data={profile.profile} className="prose profile-opening" />
              {hasRichText(profile.history) && (
                <div>
                  <h3 className="title-md">Sejarah berdirinya yayasan</h3>
                  <RichText data={profile.history} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {(profile.vision || hasRichText(profile.mission)) && (
        <section className="section profile-purpose" aria-labelledby="visi-misi">
          <div className="container profile-spread">
            <h2 id="visi-misi" className="title-lg">
              Visi dan misi
            </h2>
            <div className="profile-prose">
              {profile.vision && (
                <div>
                  <h3 className="title-md">Visi</h3>
                  <p className="profile-vision">{profile.vision}</p>
                </div>
              )}
              {hasRichText(profile.mission) && (
                <div>
                  <h3 className="title-md">Misi</h3>
                  <RichText data={profile.mission} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {values.length > 0 && (
        <section className="section" aria-labelledby="nilai">
          <div className="container profile-spread">
            <h2 id="nilai" className="title-lg">
              Nilai-nilai yayasan
            </h2>
            <ul className="profile-register">
              {values.map((value, index) => (
                <li key={value.id ?? index}>
                  <h3 className="title-md">{value.title}</h3>
                  {value.description && <p className="card__text">{value.description}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {(hasRichText(profile.organizationStructure?.description) ||
        structureChart ||
        photos.length > 0) && (
        <section className="section section--mist" aria-labelledby="struktur">
          <div className="container profile-spread">
            <h2 id="struktur" className="title-lg">
              Struktur organisasi
            </h2>
            <div className="profile-prose">
              <RichText data={profile.organizationStructure?.description} />
              {structureChart && (
                <figure>
                  <Photo
                    media={structureChart}
                    prefer="large"
                    sizes="(min-width: 1040px) 900px, 100vw"
                  />
                </figure>
              )}
              {photos.length > 0 && (
                <ul className="profile-photos">
                  {photos.map((photo) => (
                    <li key={photo.id}>
                      <figure>
                        <div className="media media--16x9">
                          <Photo media={photo.image} />
                        </div>
                        {photo.caption && (
                          <figcaption className="gallery__caption">{photo.caption}</figcaption>
                        )}
                      </figure>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {documents.length > 0 && (
        <section className="section" aria-labelledby="legalitas">
          <div className="container profile-spread">
            <h2 id="legalitas" className="title-lg">
              Dokumen legalitas
            </h2>
            <ul className="profile-register">
              {documents.map((doc) => (
                <li key={doc.id}>
                  <h3 className="title-md">{doc.name}</h3>
                  <div className="profile-register__meta">
                    {doc.year && <span className="chip">{doc.year}</span>}
                    {doc.mimeType === 'application/pdf' && (
                      <span className="chip chip--done">PDF</span>
                    )}
                  </div>
                  {doc.description && <p className="card__text">{doc.description}</p>}
                  {doc.url && (
                    <a
                      href={doc.url}
                      className="link-arrow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat dokumen
                      <span className="visually-hidden"> {doc.name}</span>
                    </a>
                  )}
                  <span className="profile-register__updated">
                    Diperbarui {formatShortDate(doc.updatedAt)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
