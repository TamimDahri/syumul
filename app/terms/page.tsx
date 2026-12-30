import type { Metadata } from "next";
import LegalPage, { ADDRESS, COMPANY, EMAIL, type Lang } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use — Syumul",
  description: "Terms for using the Syumul app, Syumul Pro subscriptions and services.",
};

const en: Lang = {
  title: "Terms of Use",
  intro: `These terms apply when you use the Syumul app ("Syumul: Solat, Quran & Halal"), syumul.com and related services provided by ${COMPANY} ("Syumul", "we"). By using Syumul, you agree to these terms. If you downloaded the app from the Apple App Store, Apple's Licensed Application End User License Agreement also applies.`,
  sections: [
    {
      h: "1. What Syumul provides",
      p: [
        "Syumul provides prayer times, qibla direction, the Quran, Halal Check, nearby halal places and mosques, and other Islamic lifestyle features and services.",
        [
          "Prayer times are calculated for your location. For official times, refer to your state religious authority.",
          "Halal Check gives a preliminary reading of a product label. It is not halal certification. Always refer to a recognised halal logo, such as JAKIM's, when it matters.",
          "Religious content in Syumul, including answers in Tanya Ustaz, is for general guidance. For rulings on your own situation, consult a qualified scholar or the relevant mufti's office.",
        ],
      ],
    },
    {
      h: "2. Your account",
      p: [
        "Some features need an account, which you open with your mobile phone number and an SMS code. You are responsible for the information you give us and for keeping access to your phone secure. Tell us straight away if you think someone else is using your account.",
      ],
    },
    {
      h: "3. Syumul Pro subscriptions",
      p: [
        [
          "Syumul Pro is an optional, auto-renewing subscription. The price and period are shown in the app before you buy.",
          "Payment is charged to your Apple ID or Google Play account when you confirm the purchase.",
          "Your subscription renews automatically unless you cancel it at least 24 hours before the end of the current period. Your account is charged for the renewal within 24 hours before the period ends.",
          "You can manage or cancel your subscription in your App Store or Google Play account settings. Deleting the app or your Syumul account does not cancel it.",
          "If a free trial is offered, any unused part of it ends when you buy a subscription.",
          "Refunds for subscriptions are handled by Apple or Google under their policies.",
        ],
        "With a Syumul Pro family plan, the person who pays can invite family members using an invitation link or code, up to the number of members shown in the app, and can remove members. They are responsible for who they invite.",
      ],
    },
    {
      h: "4. Acceptable use",
      p: [
        "Do not misuse Syumul. This includes breaking the law, interfering with the app or its servers, accessing other people's accounts, sharing invitation links for payment, or posting content that is false, offensive or infringes others' rights.",
      ],
    },
    {
      h: "5. Content and ownership",
      p: [
        "The Syumul name, logo, design and our own content belong to Syumul Digital Sdn. Bhd. Quran text, translations and other third-party content belong to their respective sources and are used with permission or under their licences.",
      ],
    },
    {
      h: "6. Disclaimers and liability",
      p: [
        "We work to keep Syumul accurate and available, but we provide it as it is and cannot guarantee it will always be error-free or uninterrupted. To the extent the law allows, we are not liable for indirect or consequential loss arising from your use of Syumul. Nothing in these terms limits your rights under Malaysian consumer law.",
      ],
    },
    {
      h: "7. Ending your use",
      p: [
        "You can stop using Syumul and delete your account at any time. We may suspend or close an account that breaks these terms.",
      ],
    },
    {
      h: "8. Governing law",
      p: ["These terms are governed by the laws of Malaysia."],
    },
    {
      h: "9. Changes and contact",
      p: [
        "We may update these terms. We will post the new version here and update the date above.",
        `${COMPANY}, ${ADDRESS}. Email: ${EMAIL}.`,
      ],
    },
  ],
};

const ms: Lang = {
  title: "Terma Penggunaan",
  intro: `Terma ini terpakai apabila anda menggunakan app Syumul ("Syumul: Solat, Quran & Halal"), syumul.com dan perkhidmatan berkaitan yang disediakan oleh ${COMPANY} ("Syumul", "kami"). Dengan menggunakan Syumul, anda bersetuju dengan terma ini. Jika anda memuat turun app daripada Apple App Store, Perjanjian Lesen Pengguna Akhir Apple (Licensed Application EULA) juga terpakai.`,
  sections: [
    {
      h: "1. Apa yang Syumul sediakan",
      p: [
        "Syumul menyediakan waktu solat, arah kiblat, al-Quran, Semak Halal, tempat halal dan masjid berhampiran, serta ciri dan perkhidmatan gaya hidup Islam yang lain.",
        [
          "Waktu solat dikira mengikut lokasi anda. Untuk waktu rasmi, rujuk pihak berkuasa agama negeri anda.",
          "Semak Halal memberi bacaan awal label produk. Ia bukan pensijilan halal. Sentiasa rujuk logo halal yang diiktiraf, seperti logo JAKIM, apabila ia penting.",
          "Kandungan agama dalam Syumul, termasuk jawapan di Tanya Ustaz, ialah panduan umum. Untuk hukum berkaitan keadaan anda sendiri, rujuk ilmuwan yang bertauliah atau pejabat mufti.",
        ],
      ],
    },
    {
      h: "2. Akaun anda",
      p: [
        "Sesetengah ciri memerlukan akaun, yang dibuka dengan nombor telefon bimbit dan kod SMS. Anda bertanggungjawab atas maklumat yang anda berikan dan memastikan akses ke telefon anda selamat. Maklumkan kami segera jika anda rasa orang lain menggunakan akaun anda.",
      ],
    },
    {
      h: "3. Langganan Syumul Pro",
      p: [
        [
          "Syumul Pro ialah langganan pilihan yang diperbaharui secara automatik. Harga dan tempoh dipaparkan dalam app sebelum anda membeli.",
          "Bayaran dicaj ke Apple ID atau akaun Google Play anda apabila anda mengesahkan pembelian.",
          "Langganan anda diperbaharui secara automatik melainkan anda membatalkannya sekurang-kurangnya 24 jam sebelum tempoh semasa tamat. Akaun anda dicaj untuk pembaharuan dalam tempoh 24 jam sebelum tempoh tamat.",
          "Anda boleh mengurus atau membatalkan langganan dalam tetapan akaun App Store atau Google Play anda. Memadam app atau akaun Syumul tidak membatalkan langganan.",
          "Jika percubaan percuma ditawarkan, baki percubaan tamat apabila anda membeli langganan.",
          "Bayaran balik langganan dikendalikan oleh Apple atau Google mengikut dasar mereka.",
        ],
        "Dengan pelan keluarga Syumul Pro, pembayar pelan boleh menjemput ahli keluarga menggunakan pautan atau kod jemputan, sehingga bilangan ahli yang dipaparkan dalam app, dan boleh mengeluarkan ahli. Pembayar bertanggungjawab atas orang yang dijemput.",
      ],
    },
    {
      h: "4. Penggunaan yang dibenarkan",
      p: [
        "Jangan salah guna Syumul. Ini termasuk melanggar undang-undang, mengganggu app atau pelayannya, mengakses akaun orang lain, menjual pautan jemputan, atau menyiarkan kandungan palsu, menyinggung atau melanggar hak orang lain.",
      ],
    },
    {
      h: "5. Kandungan dan pemilikan",
      p: [
        "Nama, logo, reka bentuk dan kandungan Syumul sendiri adalah milik Syumul Digital Sdn. Bhd. Teks al-Quran, terjemahan dan kandungan pihak ketiga lain adalah milik sumber masing-masing dan digunakan dengan kebenaran atau di bawah lesen mereka.",
      ],
    },
    {
      h: "6. Penafian dan liabiliti",
      p: [
        "Kami berusaha memastikan Syumul tepat dan sentiasa tersedia, tetapi kami menyediakannya seadanya dan tidak dapat menjamin ia sentiasa bebas ralat atau tanpa gangguan. Setakat yang dibenarkan undang-undang, kami tidak bertanggungjawab atas kerugian tidak langsung atau berbangkit daripada penggunaan Syumul. Tiada apa-apa dalam terma ini mengehadkan hak anda di bawah undang-undang pengguna Malaysia.",
      ],
    },
    {
      h: "7. Menamatkan penggunaan",
      p: [
        "Anda boleh berhenti menggunakan Syumul dan memadam akaun anda pada bila-bila masa. Kami boleh menggantung atau menutup akaun yang melanggar terma ini.",
      ],
    },
    {
      h: "8. Undang-undang yang terpakai",
      p: ["Terma ini tertakluk kepada undang-undang Malaysia."],
    },
    {
      h: "9. Perubahan dan hubungi kami",
      p: [
        "Kami mungkin mengemas kini terma ini. Versi baharu akan dipaparkan di sini dengan tarikh yang dikemas kini.",
        `${COMPANY}, ${ADDRESS}. Emel: ${EMAIL}.`,
      ],
    },
  ],
};

export default function Terms() {
  return <LegalPage en={en} ms={ms} />;
}
