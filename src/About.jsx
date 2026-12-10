import { useState } from 'react'
 
const bio =
  'Halo! Saya Zaky, mahasiswa Sistem Informasi sekaligus lulusan jurusan Teknik Komputer dan Jaringan (TKJ) dari SMKN 1 Kongbeng. Berangkat dari dasar teknis komputer dan jaringan saat SMK, saya kini memfokuskan minat pada pengembangan web front-end dan desain antarmuka untuk membangun tampilan yang bersih, responsif, dan nyaman digunakan. Saat ini saya sedang mendalami React untuk menyusun halaman berbasis komponen.'

const pendidikan = [

  {
    institusi: 'SMKN 1 Kongbeng',
    jurusan: 'Teknik Komputer dan Jaringan (TKJ)',
  },
]

const skills = [
  { nama: 'HTML', keterangan: 'Menyusun struktur dan isi halaman web.' },
  { nama: 'CSS', keterangan: 'Mengatur warna, tata letak, dan tampilan di berbagai ukuran layar.' },
  { nama: 'JavaScript', keterangan: 'Membuat halaman web bisa merespons tindakan pengguna.' },
  { nama: 'React', keterangan: 'Sedang saya dalami: komponen, pengelolaan data, dan JSX.' },
  { nama: 'Git & GitHub', keterangan: 'Menyimpan riwayat perubahan kode dan membagikannya.' },
  { nama: 'Vite', keterangan: 'Menyiapkan dan menjalankan proyek React.' },
  { nama: 'Figma', keterangan: 'Merancang tampilan antarmuka (UI) dan prototipe aplikasi.' },
  { nama: 'CorelDRAW', keterangan: 'Menggunakan software desain grafis untuk membuat ilustrasi dan visual.' },
]

function About() {
  const [dipilih, setDipilih] = useState(null)
  const [skillAktif, setSkillAktif] = useState(null)

  const pilihSkill = (skill) => {
    if (dipilih?.nama === skill.nama) {
      setDipilih(null)
    } else {
      setDipilih(skill)
      setSkillAktif(skill)
    }
  }

  return (
    <section id="tentang" className="wadah bagian about">
      <div>
        <h2 className="judul-mask">
          <span className="judul-teks">Tentang saya</span>
        </h2>
        <p className="bio">{bio}</p>

        <ul className="pendidikan">
          {pendidikan.map((item) => (
            <li key={item.institusi} className="pendidikan-item">
              <strong>{item.institusi}</strong>
              <span>{item.jurusan}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="judul-mask">
          <span className="judul-teks">Skills</span>
        </h2>
        <ul className="skills">
          {skills.map((skill) => (
            <li key={skill.nama}>
              <button
                type="button"
                className="pil"
                aria-pressed={dipilih?.nama === skill.nama}
                onClick={() => pilihSkill(skill)}
              >
                {skill.nama}
              </button>
            </li>
          ))}
        </ul>
        <div
          className={`keterangan-wadah ${dipilih ? 'terbuka' : ''}`}
          aria-live="polite"
        >
          <div className="keterangan-isi">
            {skillAktif && (
              <p key={skillAktif.nama} className="keterangan">
                {skillAktif.keterangan}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
