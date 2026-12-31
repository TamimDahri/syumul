import Image from "next/image";

const CONTACT_EMAIL = "developer@syumul.com";
const contactHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  "White-label app Syumul",
)}`;

/* The Syumul petal (from the brand icon), drawn in a 100 × 116 box. */
const PETAL =
  "M50 0C56 12 74 22 86 32C97 41 100 50 100 58C100 70 92 78 80 88C68 98 56 106 50 116C44 106 32 98 20 88C8 78 0 70 0 58C0 50 3 41 14 32C26 22 44 12 50 0Z";

type IconName =
  | "clock"
  | "compass"
  | "book"
  | "shield"
  | "pin"
  | "moon"
  | "person"
  | "heart"
  | "coins"
  | "plane"
  | "users"
  | "mosque"
  | "arrow"
  | "check";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </>
    ),
    book: (
      <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5v13" />
    ),
    shield: <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4" />,
    pin: (
      <>
        <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    moon: <path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z" />,
    person: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c1-3.5 4-5 7-5s6 1.5 7 5" />
      </>
    ),
    heart: (
      <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
    ),
    coins: (
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </>
    ),
    plane: <path d="M21 4l-8.5 8.5M21 4l-6 17-3.5-8.5L3 9z" />,
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" />
        <circle cx="17" cy="9" r="2.5" />
        <path d="M16 14.6c2.2.2 4 1.6 4.7 4.4" />
      </>
    ),
    mosque: (
      <path d="M12 3c0 2-4 3.5-4 7h8c0-3.5-4-5-4-7zM6 10h12v10H6zM10 20v-4a2 2 0 014 0v4M3 20V12M21 20V12M2 20h20" />
    ),
    arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

/* ---------- Ecosystem lattice (brand "Modular concept") ---------- */

type LatticePetal = { label: string; col: number; row: number; live?: boolean };

const lattice: LatticePetal[] = [
  { label: "Solat", col: 0, row: -1, live: true },
  { label: "Quran", col: -1, row: 0, live: true },
  { label: "Halal", col: 1, row: 0, live: true },
  { label: "Masjid", col: 0, row: 1, live: true },
  { label: "Zakat", col: -2, row: -1, live: true },
  { label: "Sedekah", col: 2, row: 1, live: true },
  { label: "Ustaz", col: 1, row: -2, live: true },
  { label: "Khatam", col: -1, row: -2, live: true },
  { label: "Qurban", col: 2, row: -1 },
  { label: "Wakaf", col: -2, row: 1 },
  { label: "Travel", col: -1, row: 2 },
];

function EcosystemLattice() {
  const cx = 232;
  const cy = 302;
  const dx = 84;
  const dy = 114;
  return (
    <svg
      className="lattice"
      viewBox="0 0 464 604"
      role="img"
      aria-label="Ekosistem Syumul: Solat, Quran, Halal, Masjid, Zakat, Sedekah, Tanya Ustaz dan Khatam Bersama kini dalam app; Qurban, Wakaf dan Travel coming soon"
    >
      {lattice.map((p) => {
        const x = cx + p.col * dx;
        const y = cy + p.row * dy;
        return (
          <g key={p.label} className={p.live ? "lp live" : "lp next"}>
            <path
              d={PETAL}
              transform={`translate(${x - 64} ${y - 74}) scale(1.28)`}
              vectorEffect="non-scaling-stroke"
            />
            <text x={x} y={y + 8} textAnchor="middle">
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function HeroPetals() {
  return (
    <svg className="hero-petals" viewBox="0 0 1024 1024" aria-hidden="true">
      <path d={PETAL} transform="translate(376 226) scale(2.72)" />
      <path d={PETAL} transform="translate(224 482) scale(2.72)" />
      <path d={PETAL} transform="translate(528 482) scale(2.72)" />
    </svg>
  );
}

/* ---------- Phone mock-up of the Syumul app ---------- */

function PhoneHome() {
  const tiles: { icon: IconName; label: string }[] = [
    { icon: "clock", label: "Solat" },
    { icon: "compass", label: "Qiblat" },
    { icon: "book", label: "Quran" },
    { icon: "shield", label: "Halal" },
    { icon: "mosque", label: "Masjid" },
    { icon: "coins", label: "Zakat" },
  ];
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-notch" />
      <div className="phone-screen">
        <div className="ph-top">
          <div>
            <small>Assalamualaikum</small>
            <strong>Kuala Lumpur</strong>
          </div>
          <Image src="/syumul-icon.png" alt="" width={30} height={30} />
        </div>

        <div className="ph-prayer">
          <small>Solat seterusnya</small>
          <div className="ph-prayer-row">
            <strong>Asar</strong>
            <span>4:21 PTG</span>
          </div>
          <div className="ph-times">
            <span>Subuh</span>
            <span>Zohor</span>
            <span className="on">Asar</span>
            <span>Maghrib</span>
            <span>Isyak</span>
          </div>
        </div>

        <div className="ph-grid">
          {tiles.map((t) => (
            <div key={t.label} className="ph-tile">
              <span className="ph-ico">
                <Icon name={t.icon} size={18} />
              </span>
              <small>{t.label}</small>
            </div>
          ))}
        </div>

        <div className="ph-card">
          <span className="ph-ico">
            <Icon name="book" size={18} />
          </span>
          <div>
            <small>Sambung bacaan</small>
            <strong>Al-Kahf · ayat 10</strong>
          </div>
        </div>

        <div className="ph-card">
          <span className="ph-ico">
            <Icon name="users" size={18} />
          </span>
          <div>
            <small>Khatam Bersama</small>
            <strong>Keluarga · juz 12</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function ClientPhone({
  name,
  kind,
  tone,
  modules,
}: {
  name: string;
  kind: string;
  tone: string;
  modules: string[];
}) {
  return (
    <div className={`client-phone ${tone}`} aria-hidden="true">
      <div className="cp-head">
        <span className="cp-logo">{name.slice(0, 1)}</span>
        <div>
          <strong>{name}</strong>
          <small>{kind}</small>
        </div>
      </div>
      <div className="cp-hero" />
      <div className="cp-list">
        {modules.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="cp-foot">Dikuasakan Syumul</div>
    </div>
  );
}

/* ---------- Content ---------- */

const liveFeatures: {
  icon: IconName;
  title: string;
  body: string;
  wide?: boolean;
}[] = [
  {
    icon: "shield",
    title: "Semak Halal",
    body: "Ambil gambar label atau taip senarai ramuan untuk bacaan awal oleh AI. Jika logo halal kelihatan, Syumul turut menyemak portal halal JAKIM. Ini bukan pensijilan halal, dan tempat makan halal berdekatan juga ada di tab yang sama.",
    wide: true,
  },
  {
    icon: "clock",
    title: "Waktu solat & azan",
    body: "Waktu solat ikut zon e-Solat JAKIM, dengan azan dan peringatan, serta panduan musafir.",
  },
  {
    icon: "compass",
    title: "Qiblat",
    body: "Kompas Qiblat yang dikira dalam telefon anda, di mana sahaja anda berada.",
  },
  {
    icon: "book",
    title: "Al-Quran & Tasmik",
    body: "Mushaf penuh dan tanda buku, serta Tasmik, Surah Finder dan Imam Assist yang mendengar bacaan anda.",
  },
  {
    icon: "mosque",
    title: "Masjid berdekatan",
    body: "Cari masjid dan surau berdekatan, dengan anggaran bilangan pengguna Syumul pada waktu solat.",
  },
  {
    icon: "users",
    title: "Khatam Bersama",
    body: "Baca al-Quran bersama keluarga dan kawan, dan ikut ayat yang sedang dibaca oleh hos.",
  },
  {
    icon: "person",
    title: "Tanya Ustaz",
    body: "Hantar soalan agama kepada ustaz yang dilantik, tanpa nama anda.",
  },
  {
    icon: "coins",
    title: "Zakat & Sedekah",
    body: "Kira dan bayar zakat terus kepada pusat zakat negeri, dan bersedekah melalui DuitNow QR.",
  },
];

const proPoints = [
  "Satu langganan untuk seluruh keluarga. Jemput ahli dengan pautan.",
  "Tasmik, Surah Finder dan Imam Assist tanpa had bulanan",
  "Semak Halal oleh AI tanpa had",
  "Soalan sulit kepada ustaz di Tanya Ustaz",
];

const upcoming: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "moon",
    title: "Qurban & Aqiqah",
    body: "Wakilkan ibadah korban kepada ladang dan rumah sembelih yang disahkan. Anda terima video sembelihan dengan nama anda, sijil digital dan laporan agihan.",
  },
  {
    icon: "person",
    title: "Tempah Ustaz & Ustazah",
    body: "Tempah kelas mengaji, fardu ain, tazkirah atau tahlil dengan pengajar bertauliah. Ada pilihan ustazah untuk wanita dan kanak-kanak.",
  },
  {
    icon: "heart",
    title: "Wakaf",
    body: "Sumbang kepada projek wakaf bersama Majlis Agama Islam negeri, dengan kemajuan projek yang telus dan sijil wakaf atas nama anda.",
  },
  {
    icon: "plane",
    title: "Travel & Umrah",
    body: "Pakej umrah daripada agensi berlesen sahaja, panduan manasik, serta hotel dan makanan halal di destinasi.",
  },
];

const audiences = [
  "Masjid & surau",
  "Majlis agama & pusat zakat",
  "Institusi wakaf",
  "Sekolah tahfiz",
  "Agensi umrah",
  "Jenama halal",
];

const principles = [
  {
    title: "Privasi dahulu",
    body: "Tiada iklan, tiada alat penjejakan, dan kami tidak menjual data anda.",
  },
  {
    title: "Akad dijelaskan sebelum bayaran",
    body: "Setiap perkhidmatan berbayar menunjukkan akadnya sebelum anda membayar.",
  },
  {
    title: "Rakan yang disahkan",
    body: "Ustaz yang dilantik, pusat zakat rasmi, dan rakan yang diperiksa.",
  },
  {
    title: "Menyemak, bukan mensijilkan",
    body: "Syumul membantu menyemak status halal. Pensijilan kekal di tangan badan yang diiktiraf.",
  },
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top" aria-label="Syumul, ke atas">
            <Image
              src="/syumul-wordmark.png"
              alt="Syumul"
              width={458}
              height={131}
              priority
            />
          </a>
          <nav aria-label="Utama">
            <a href="#ciri">Ciri</a>
            <a href="#pro">Syumul Pro</a>
            <a href="#akan-datang">Coming soon</a>
            <a href="#white-label">Untuk organisasi</a>
          </nav>
          <a className="btn btn-primary btn-sm" href="#dapatkan">
            Dapatkan app
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Muslim super app</p>
              <h1>
                Satu app.
                <br />
                Seluruh kehidupan <span>Muslim.</span>
              </h1>
              <p className="lead">
                Waktu solat, Qiblat, al-Quran, semakan halal, masjid
                berdekatan, zakat dan Tanya Ustaz, semuanya dalam satu app.
              </p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#ciri">
                  Lihat ciri <Icon name="arrow" size={18} />
                </a>
                <a className="btn btn-ghost" href="#pro">
                  Syumul Pro
                </a>
              </div>
              <p className="hero-note">
                Coming soon on Google Play &amp; App Store.
              </p>
            </div>
            <div className="hero-visual">
              <HeroPetals />
              <PhoneHome />
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="section features" id="ciri">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Kini dalam app</p>
              <h2>Semua yang anda perlukan, setiap hari.</h2>
              <p className="lead">
                Waktu solat, Qiblat, al-Quran, zakat dan sedekah boleh
                digunakan tanpa akaun.
              </p>
            </div>
            <div className="bento">
              {liveFeatures.map((f) => (
                <article
                  key={f.title}
                  className={f.wide ? "card card-wide" : "card"}
                >
                  <span className="card-ico">
                    <Icon name={f.icon} />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                  {f.wide && (
                    <div className="scan" aria-hidden="true">
                      <div className="scan-frame">
                        <span>Ramuan</span>
                        <i />
                        <i />
                        <i className="short" />
                      </div>
                      <div className="scan-result">
                        <Icon name="check" size={16} /> Bacaan awal: tiada
                        ramuan meragukan dikesan
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Syumul Pro */}
        <section className="section pro" id="pro">
          <div className="wrap pro-grid">
            <div>
              <p className="eyebrow on-dark">Syumul Pro</p>
              <h2>Lebih untuk anda dan keluarga.</h2>
              <p className="lead">
                Semua ciri asas Syumul kekal percuma. Syumul Pro membuka had
                bulanan dan menambah ciri untuk seisi keluarga.
              </p>
              <ul className="ticks">
                {proPoints.map((p) => (
                  <li key={p}>
                    <Icon name="check" size={18} /> {p}
                  </li>
                ))}
              </ul>
              <p className="pro-note">
                Dilanggan melalui App Store atau Google Play.
              </p>
            </div>
            <div className="pro-card" aria-hidden="true">
              <div className="pro-card-head">
                <Image src="/syumul-icon.png" alt="" width={44} height={44} />
                <div>
                  <strong>Syumul Pro</strong>
                  <small>Pelan keluarga</small>
                </div>
              </div>
              <div className="pro-members">
                <span>
                  <i>A</i> Ayah <em>Pembayar</em>
                </span>
                <span>
                  <i>I</i> Ibu
                </span>
                <span>
                  <i>A</i> Aisyah
                </span>
                <span className="invite">+ Jemput ahli keluarga</span>
              </div>
            </div>
          </div>
        </section>

        {/* Ecosystem + upcoming */}
        <section className="section eco" id="akan-datang">
          <div className="wrap eco-grid">
            <div>
              <p className="eyebrow">Coming soon</p>
              <h2>Satu ekosistem, kelopak demi kelopak.</h2>
              <p className="lead">
                Setiap kelopak ialah satu perkhidmatan dalam app Syumul. Yang
                berisi sudah ada hari ini, yang bergaris sedang dibina.
              </p>
              <ul className="legend">
                <li>
                  <span className="dot live" /> Kini dalam app
                </li>
                <li>
                  <span className="dot next" /> Coming soon
                </li>
              </ul>
            </div>
            <EcosystemLattice />
          </div>
          <div className="wrap">
            <ol className="roadmap">
              {upcoming.map((u, i) => (
                <li key={u.title}>
                  <span className="rm-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="card-ico">
                    <Icon name={u.icon} />
                  </span>
                  <div>
                    <h3>{u.title}</h3>
                    <p>{u.body}</p>
                  </div>
                  <span className="pill">Coming soon</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Principles */}
        <section className="section" id="prinsip">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Prinsip yang kami pegang</p>
              <h2>Amanah dahulu, teknologi kemudian.</h2>
            </div>
            <div className="principles">
              {principles.map((p) => (
                <article key={p.title}>
                  <svg viewBox="0 0 100 116" className="mini-petal" aria-hidden="true">
                    <path d={PETAL} />
                  </svg>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Get the app */}
        <section className="section closing" id="dapatkan">
          <div className="wrap closing-box">
            <HeroPetals />
            <div>
              <h2>Syumul akan tiba di telefon anda.</h2>
              <p className="lead">
                Coming soon on Google Play &amp; App Store.
              </p>
            </div>
            <a className="btn btn-primary" href="#ciri">
              Lihat ciri <Icon name="arrow" size={18} />
            </a>
          </div>
        </section>

        {/* White label, secondary */}
        <section className="section org" id="white-label">
          <div className="wrap org-grid">
            <div>
              <p className="eyebrow">Untuk organisasi</p>
              <h2>Perlukan app sendiri? Kami bina di atas Syumul.</h2>
              <p className="lead">
                Masjid, pusat zakat, institusi wakaf dan jenama halal boleh
                melancarkan white-label app dengan nama dan logo sendiri,
                menggunakan modul Syumul.
              </p>
              <div className="org-chips">
                {audiences.map((a) => (
                  <span key={a} className="chip-light">
                    {a}
                  </span>
                ))}
              </div>
              <a className="btn btn-ghost" href={contactHref}>
                Bincang dengan kami <Icon name="arrow" size={18} />
              </a>
            </div>
            <div className="org-visual">
              <div className="client-row">
                <ClientPhone
                  name="Masjid Anda"
                  kind="App jemaah"
                  tone="t-teal"
                  modules={["Waktu solat", "Kuliah", "Tabung"]}
                />
                <ClientPhone
                  name="Institusi Anda"
                  kind="Wakaf & zakat"
                  tone="t-navy"
                  modules={["Projek wakaf", "Kira zakat", "Laporan"]}
                />
                <ClientPhone
                  name="Jenama Anda"
                  kind="Pelanggan"
                  tone="t-plum"
                  modules={["Semak halal", "Kedai", "Ganjaran"]}
                />
              </div>
              <p className="org-caption">Contoh sahaja</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div>
            <Image
              src="/syumul-wordmark.png"
              alt="Syumul"
              width={458}
              height={131}
              className="footer-logo"
            />
            <p>Panduan Muslim, secara menyeluruh.</p>
          </div>
          <nav aria-label="Kaki">
            <a href="#ciri">Ciri</a>
            <a href="#pro">Syumul Pro</a>
            <a href="#akan-datang">Coming soon</a>
            <a href="#white-label">Untuk organisasi</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/support">Support</a>
            <a href="/delete-account">Delete account</a>
          </nav>
          <small>© {new Date().getFullYear()} Syumul Digital Sdn. Bhd.</small>
        </div>
      </footer>
    </>
  );
}
