import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import foto from './assets/foto.jpg'

const nama = 'Muhammad Arkan Zaky'
const tagline = 'Mahasiswa Sistem Informasi yang sedikit tertarik dengan desain.'

function Header() {
  const [gelap, setGelap] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  const transisiRef = useRef(null)
  const scrollAnimRef = useRef(null)
  const scrollCleanupRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.tema = gelap ? 'gelap' : 'terang'
  }, [gelap])

  useEffect(() => {
    return () => {
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current)
      }
      scrollCleanupRef.current?.()
    }
  }, [])

  const gantiTema = (e) => {
    const temaBaru = !gelap
    const kurangiGerak = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (!document.startViewTransition || kurangiGerak) {
      setGelap(temaBaru)
      return
    }

    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radiusAkhir = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    )

    document.documentElement.classList.add('transisi-tema')

    const transisi = document.startViewTransition(() => {
      document.documentElement.dataset.tema = temaBaru ? 'gelap' : 'terang'
      flushSync(() => {
        setGelap(temaBaru)
      })
    })

    transisiRef.current = transisi

    const laporkanKesalahan = (error) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        console.error('Transisi tema gagal:', error)
      }
    }

    transisi.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radiusAkhir}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 550,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
      })
      .catch(laporkanKesalahan)

    transisi.finished
      .catch(laporkanKesalahan)
      .finally(() => {
        if (transisiRef.current === transisi) {
          document.documentElement.classList.remove('transisi-tema')
        }
      })
  }

  const inisial = nama
    .split(' ')
    .slice(0, 2)
    .map((kata) => kata[0])
    .join('')

  const gulirHalus = (e, targetId) => {
    const elemenTujuan = document.querySelector(targetId)
    if (!elemenTujuan) return

    e.preventDefault()

    if (scrollAnimRef.current !== null) {
      cancelAnimationFrame(scrollAnimRef.current)
      scrollAnimRef.current = null
    }
    scrollCleanupRef.current?.()
    scrollCleanupRef.current = null

    const kurangiGerak = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (kurangiGerak) {
      elemenTujuan.scrollIntoView()
      window.history.pushState(null, '', targetId)
      return
    }

    const posisiAwal = window.scrollY
    const marginAtas =
      parseFloat(getComputedStyle(elemenTujuan).scrollMarginTop) || 0
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight
    const posisiTujuan = Math.min(
      Math.max(
        0,
        elemenTujuan.getBoundingClientRect().top + window.scrollY - marginAtas,
      ),
      maxScroll,
    )
    const jarak = posisiTujuan - posisiAwal
    if (Math.abs(jarak) < 1) {
      window.history.pushState(null, '', targetId)
      return
    }

    const durasi = Math.min(1250, Math.max(850, Math.abs(jarak) * 0.75))
    let waktuMulai = null

    const easeInOutQuad = (t) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2

    const hentikan = () => {
      if (scrollAnimRef.current !== null) {
        cancelAnimationFrame(scrollAnimRef.current)
        scrollAnimRef.current = null
      }
      window.removeEventListener('wheel', hentikan)
      window.removeEventListener('touchstart', hentikan)
      if (scrollCleanupRef.current === hentikan) {
        scrollCleanupRef.current = null
      }
    }

    scrollCleanupRef.current = hentikan
    window.addEventListener('wheel', hentikan, { passive: true })
    window.addEventListener('touchstart', hentikan, { passive: true })

    const langkah = (waktuSekarang) => {
      if (!waktuMulai) waktuMulai = waktuSekarang
      const progres = Math.min((waktuSekarang - waktuMulai) / durasi, 1)
      const posisiBaru = posisiAwal + jarak * easeInOutQuad(progres)

      if (progres < 1) {
        window.scrollTo({ top: posisiBaru, behavior: 'instant' })
        scrollAnimRef.current = requestAnimationFrame(langkah)
      } else {
        window.scrollTo({ top: posisiTujuan, behavior: 'instant' })
        hentikan()
        window.history.pushState(null, '', targetId)
      }
    }

    scrollAnimRef.current = requestAnimationFrame(langkah)
  }

  return (
    <header className="header">
      <div className="wadah">
        <div className="bilah">
          <nav className="menu">
            <a href="#tentang" onClick={(e) => gulirHalus(e, '#tentang')}>
              Tentang
            </a>
            <a href="#proyek" onClick={(e) => gulirHalus(e, '#proyek')}>
              Proyek
            </a>
            <a href="#kontak" onClick={(e) => gulirHalus(e, '#kontak')}>
              Kontak
            </a>
          </nav>

          <button
            type="button"
            className="tombol-tema"
            aria-label={gelap ? 'Mode terang' : 'Mode gelap'}
            title={gelap ? 'Mode terang' : 'Mode gelap'}
            onClick={gantiTema}
          >
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <g className={`ikon-matahari ${gelap ? 'aktif' : 'nonaktif'}`}>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5" />
              </g>
              <g className={`ikon-bulan ${!gelap ? 'aktif' : 'nonaktif'}`}>
                <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
              </g>
            </svg>
          </button>
        </div>

        <div className="header-isi">
          <div className="pas-foto">
            {foto ? (
              <img src={foto} alt={`Foto ${nama}`} />
            ) : (
              <span aria-label="Foto belum diisi">{inisial}</span>
            )}
          </div>

          <div>
            <h1>{nama}</h1>
            <p className="tagline">{tagline}</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
