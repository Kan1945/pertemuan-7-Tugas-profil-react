import { useState } from 'react'
import evoting from './assets/evoting.jpg'
import carousel from './assets/carousel.jpg'
import profil from './assets/profil.jpg'

const projects = [
  {
    id: 1,
    judul: 'Desain Aplikasi E-Voting Kampus',
    kategori: 'Desain UI',
    gambar: evoting,
    deskripsi:
      'Rancangan antarmuka aplikasi pemilihan kandidat. Pemilih memasukkan kode room, memilih kandidat, memverifikasi identitas dengan NIM dan kartu mahasiswa, lalu memverifikasi wajah. Penanda langkah menunjukkan posisi pemilih dalam proses.',
    teknologi: 'Figma',
    link: '',
  },
  {
    id: 2,
    judul: 'Carousel Kebebasan Berekspresi di Era Digital',
    kategori: 'Desain Grafis',
    gambar: carousel,
    deskripsi:
      'Konten carousel enam slide tentang kebebasan berekspresi dan UU ITE: pembuka, hak dan realita hukum, literasi digital, regulasi yang adil, dan penutup beserta referensi.',
    teknologi: 'CorelDRAW',
    link: '',
  },
  {
    id: 3,
    judul: 'Halaman Profil Pribadi',
    kategori: 'Web',
    gambar: profil,
    deskripsi:
      'Halaman profil dengan foto bergaya kartu identitas, bio, dan daftar skill. Dibuat untuk berlatih memecah halaman menjadi komponen React.',
    teknologi: 'React, Vite, CSS',
    link: '',
  },
]
const daftarKategori = ['Semua', ...new Set(projects.map((p) => p.kategori))]

function Projects() {
  const [filter, setFilter] = useState('Semua')
  const [terbuka, setTerbuka] = useState(null)

  const tampil =
    filter === 'Semua' ? projects : projects.filter((p) => p.kategori === filter)

  return (
    <section id="proyek" className="wadah bagian">
      <h2 className="judul-mask">
        <span className="judul-teks">Proyek ({tampil.length})</span>
      </h2>

      <div className="filter" role="group" aria-label="Filter proyek">
        {daftarKategori.map((kategori) => (
          <button
            key={kategori}
            type="button"
            className="pil"
            aria-pressed={filter === kategori}
            onClick={() => setFilter(kategori)}
          >
            {kategori}
          </button>
        ))}
      </div>

      <ul key={filter} className="daftar-proyek">
        {tampil.map((proyek, index) => {
          const buka = terbuka === proyek.id

          return (
            <li
              key={proyek.id}
              className="proyek"
              style={{ '--urutan': index }}
            >
              <h3>
                <button
                  type="button"
                  className="proyek-judul"
                  aria-expanded={buka}
                  onClick={() => setTerbuka(buka ? null : proyek.id)}
                >
                  <span>{proyek.judul}</span>
                  <span
                    className={`tanda ${buka ? 'putar' : ''}`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
              </h3>

              <div className={`proyek-detail ${buka ? 'terbuka' : ''}`}>
                <div className="proyek-detail-isi">
                  <div className="proyek-detail-konten">
                    <p>{proyek.deskripsi}</p>
                    <p className="teknologi">{proyek.teknologi}</p>
                    <img src={proyek.gambar} alt={`Tampilan ${proyek.judul}`} />
                    {proyek.link && (
                      <a href={proyek.link} target="_blank" rel="noreferrer">
                        Lihat proyek
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default Projects
