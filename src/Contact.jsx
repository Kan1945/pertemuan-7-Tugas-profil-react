import { useState } from 'react'

const emailUtama = 'zakyykaz2012@gmail.com'

const daftarKontak = [
  {
    label: 'Email',
    nilai: emailUtama,
    href: `mailto:${emailUtama}`,
  },
  {
    label: 'GitHub',
    nilai: 'github.com/Kan1945',
    href: 'https://github.com/Kan1945',
  },
  {
    label: 'Instagram',
    nilai: '@kanzakii.__',
    href: 'https://instagram.com/kanzakii.__',
  },
]

function Contact() {
  const [statusSalin, setStatusSalin] = useState('')

  const salinEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailUtama)
      setStatusSalin('Email tersalin!')
    } catch {
      setStatusSalin('Gagal menyalin email.')
    }

    setTimeout(() => setStatusSalin(''), 2000)
  }

  return (
    <>
      <section id="kontak" className="wadah bagian kontak">
        <div>
          <h2 className="judul-mask">
            <span className="judul-teks">Kontak</span>
          </h2>
          <p className="kontak-pengantar">
            Terbuka untuk peluang kerja sama, proyek freelance, atau pertanyaan terkait pengembangan web dan desain antarmuka. Jangan ragu untuk menghubungi saya melalui email atau media ini.
          </p>

          <button
            type="button"
            className="pil tombol-salin"
            onClick={salinEmail}
            aria-live="polite"
          >
            {statusSalin || 'Salin alamat email'}
          </button>
        </div>

        <ul className="daftar-kontak">
          {daftarKontak.map((item) => (
            <li key={item.label} className="kontak-item">
              <span className="kontak-label">{item.label}</span>
              <a
                href={item.href}
                target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={
                  item.href.startsWith('mailto:') ? undefined : 'noreferrer'
                }
                className="kontak-nilai"
              >
                {item.nilai}
                <span className="panah" aria-hidden="true">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="wadah footer">
        <p>© {new Date().getFullYear()} Muhammad Arkan Zaky</p>
      </footer>
    </>
  )
}

export default Contact
