# Design Language — Yayasan Daarul Ummahaat

**Status:** Public site redesigned with Hallmark in November 2026, using the agreed foundation identity.
**Visual reference:** design canvas (private): https://claude.ai/artifact/44m6smpD3Kq6v6WAneucgp
The original canvas records the starting direction. The implemented public tokens live in `src/app/(frontend)/tokens.css`.

## Principles

1. **Clean, not lavish.** A charitable foundation should feel welcoming and modest: white space, real photography, no glossy effects.
2. **Clear for donors.** Amber is reserved for donating, so the most important action is never in doubt.
3. **Light and readable.** Generous type, high contrast, few decorations. Must be fast on a mid-range phone over mobile data.

## Colour

The brand colour is taken directly from `logo.png`, which is one flat green. About 81% of its opaque pixels are `#007150`.

| Token | Hex | Use |
|---|---|---|
| Paper | `#FAFBF9` | Neutral off-white page ground and masthead |
| White | `#FFFFFF` | Inputs and inset surfaces |
| Mist | `#EDF2E9` | Section heads, directories and invitations |
| Emerald | `#007150` | Brand and primary: buttons, links, accents. Also the success colour |
| Deep Emerald | `#00402E` | Impact band, footer, hover, dark sections, buttons placed on amber |
| Amber | `#E8A93A` | Donate actions only. Ink text on top |
| Ink | `#17251F` | Body text |
| Muted | `#4F5F58` | Secondary text |
| Mint | `#DAF1EB` | Category chips |
| Line | `#CDD7CB` | Section rules and dividers |
| Input border | `#7D8C85` | Form field borders |
| Amber Text | `#8F5210` | Amber-toned text on light grounds |
| Amber Tint | `#F7E3B8` | Seasonal status background |
| Error | `#B3402A` | Errors |
| Light mint (on dark) | `#B4DCCD` | Secondary text on Deep Emerald |

### Contrast (computed, WCAG 2.x)

| Pair | Ratio |
|---|---|
| Ink on White | 15.9:1 |
| Muted on White | 6.8:1 |
| White on Emerald | 6.0:1 |
| White on Deep Emerald | 11.9:1 |
| Ink on Amber | 7.7:1 |
| Amber on Deep Emerald | 5.7:1 |
| Amber Text on White | 6.2:1 |
| Emerald on Mist | 5.3:1 |
| Emerald on Mint | 5.1:1 |
| Error on White | 5.7:1 |
| Input border on White | 3.5:1 |

Rules:

- Amber is a fill, never text on white (2.1:1). Use Amber Text on light grounds.
- Emerald never sits directly on amber (2.9:1). Buttons on an amber panel use Deep Emerald.
- Colours that must be told apart also differ in lightness, not hue alone.

## Typography

| Role | Face | Weights |
|---|---|---|
| Headings, numbers | Inter | 500, 600 |
| Body, navigation, buttons, forms | Inter | 400, 500, 600, 700 |

| Style | Face | Size / line height | Notes |
|---|---|---|---|
| Heading 1 | Inter 600 | 44–75px / 1.025 | The home headline scales down to 34px on narrow phones |
| Heading 2 | Inter 600 | 34–55px / 1.15 | Fluid section headings |
| Heading 3 | Inter 600 | 24px / 1.25 | Entry titles can reach 32px |
| Body | Inter 400 | 16px / 1.65 | |
| Small | Inter 500 | 14 / 20 | |
| Section and category labels | Inter 500–600 | 14 / 20 | Sentence case |

## Shape, motif and space

- **Radius:** 4px for controls and media. Status chips and lightbox controls can be round.
- **Hero image:** a 3:2 landscape with a rounded upper corner. A labelled illustration of a reading lesson fills the space until the foundation supplies its own hero photograph.
- **Category illustrations:** a book for Pendidikan, hands holding a seedling for Pembinaan Yatim and a woven food basket for Kesejahteraan Masyarakat. The accompanying link text names each category.
- **Page composition:** program listings use an unboxed image grid, events use date-led rows, and the gallery alternates larger and smaller images. Profile, donation and contact information use ruled columns that stack on small screens.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 72, 96.
- **Depth:** separate entries with a fine rule. Keep shadows for raised controls.
- **Focus:** 2px Deep Emerald outline with a 3px offset.
- **Touch targets:** at least 44px.

## Logo

- Source: `logo.png` in the repository root. It is a single flat green on a transparent background. The transparent pixels contain a stray dark glow in their RGB values, so use only the opaque pixels (alpha) when recolouring.
- **Emerald version** for white and light grounds. **White version** for Deep Emerald and other dark grounds.
- The header displays the configured logo image, with the emerald dome-and-book emblem as its fallback. The full site name identifies the home link for screen readers and appears in the footer copyright.
- The wordmark's decorative lettering can read as "Daarut" at small sizes because the "l" resembles a "t". Worth confirming with whoever made the logo.
- A vector source (SVG or the original design file) is needed for large uses. The cleaned copies were made from the 1024px raster and will soften if scaled up.

## Copy conventions

- Interface copy is Indonesian (Beranda, Tentang, Program, Acara, Galeri, Kontak, Donasi). URLs stay English as in the requirements (`/programs`, `/events`).
- Missing content is shown as a bracketed placeholder, for example `[Nama acara]`, never invented.
- The impact figures in the mockups (100+, 50+, 30+, 1000+) are the examples from `docs/requirements.md`, not real data.

## Panduan foto untuk pengelola

| Tempat | Foto yang disarankan |
|---|---|
| Beranda, gambar utama | Foto mendatar 3:2, idealnya 1800 × 1200 piksel. Ambil momen pendamping dan peserta sedang membaca atau belajar bersama. Usahakan wajah, tangan dan buku berada di tengah bingkai. Pilih foto ini pada bagian Hero di pengaturan halaman beranda. |
| Gambar unggulan program | Tunjukkan kegiatan yang membedakan program tersebut. Untuk beasiswa, misalnya, pilih foto sesi pendampingan mahasiswa. Gunakan foto mendatar dan isi teks alternatif sesuai kegiatan yang terlihat. |
| Acara dan galeri | Pilih foto dari acara yang disebutkan. Padukan satu foto suasana dengan foto detail, misalnya perlengkapan belajar atau bahan yang sedang disiapkan. Cantumkan kegiatan dan tempat dalam keterangan bila sudah terkonfirmasi. |
