import type { Metadata } from "next";
import LegalPage, { EMAIL, type Lang } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Delete your account — Syumul",
  description: "How to delete your Syumul account and the data linked to it.",
};

const en: Lang = {
  title: "Delete your Syumul account",
  intro: "You can delete your Syumul account, and the personal data linked to it, at any time.",
  sections: [
    {
      h: "Delete it in the app",
      p: [
        "Open Settings, tap your name, then tap Delete account. Your account is deleted from our database straight away.",
      ],
    },
    {
      h: "Can't use the app?",
      p: [
        `Email ${EMAIL} with the subject "Delete my account" and the phone number registered to your account. We will confirm it is you and delete the account.`,
      ],
    },
    {
      h: "What is deleted",
      p: [
        [
          "Your name, phone number and email.",
          "Your bookmarks and logins.",
          "Your Syumul Pro family membership.",
          "The Khatam together sessions you started or joined.",
          "Your questions in Tanya Ustaz, with their answers.",
        ],
      ],
    },
    {
      h: "What remains, and for how long",
      p: [
        [
          "The Syumul Pro plan record (Apple's subscription number or Google Play's purchase token, plan type, dates and family invitations), no longer linked to you.",
          "The count of free uses, with a hashed form of your phone number, until the following month.",
          "The record of recent SMS login requests (phone number and IP address), for about a day.",
          "Copies in our server backups, for up to 3 months.",
          "Data stored on your phone, until you delete the app.",
        ],
        "Full details are in our Privacy Policy at syumul.com/privacy.",
      ],
    },
    {
      h: "Before you delete",
      p: [
        [
          "Deleting your account does not cancel a Syumul Pro subscription. Cancel it in your Apple Account settings on iPhone, or in Google Play on Android.",
          "If you pay for a family plan, the other members will lose Syumul Pro.",
          "On iPhone, tap \"Remove my details from this phone\" in the zakat section first, because the system may keep zakat payer details after the app is deleted.",
        ],
      ],
    },
  ],
};

const ms: Lang = {
  title: "Padam akaun Syumul anda",
  intro: "Anda boleh memadam akaun Syumul anda, dan data peribadi yang berkaitan, pada bila-bila masa.",
  sections: [
    {
      h: "Padam dalam app",
      p: [
        "Buka Tetapan, tekan nama anda, kemudian tekan Padam akaun. Akaun anda dipadam daripada pangkalan data kami serta-merta.",
      ],
    },
    {
      h: "Tidak dapat menggunakan app?",
      p: [
        `Emel ${EMAIL} dengan subjek "Padam akaun saya" dan nombor telefon yang didaftarkan pada akaun anda. Kami akan mengesahkan identiti anda dan memadam akaun tersebut.`,
      ],
    },
    {
      h: "Apa yang dipadam",
      p: [
        [
          "Nama, nombor telefon dan e-mel anda.",
          "Tanda buku dan log masuk anda.",
          "Keahlian keluarga Syumul Pro anda.",
          "Khatam Bersama yang anda mulakan atau sertai.",
          "Soalan anda di Tanya Ustaz, bersama jawapannya.",
        ],
      ],
    },
    {
      h: "Apa yang tinggal, dan berapa lama",
      p: [
        [
          "Rekod pelan Syumul Pro (nombor langganan Apple atau token pembelian Google Play, jenis pelan, tarikh dan jemputan keluarga), tanpa kaitan dengan anda.",
          "Kiraan penggunaan percuma, dengan cincangan nombor telefon anda, sehingga bulan berikutnya.",
          "Rekod permintaan SMS log masuk baru-baru ini (nombor telefon dan alamat IP), selama kira-kira sehari.",
          "Salinan dalam sandaran pelayan kami, sehingga 3 bulan.",
          "Data yang disimpan dalam telefon anda, sehingga anda memadam app.",
        ],
        "Butiran penuh ada dalam Dasar Privasi kami di syumul.com/privacy.",
      ],
    },
    {
      h: "Sebelum anda memadam",
      p: [
        [
          "Memadam akaun tidak membatalkan langganan Syumul Pro. Batalkan dalam tetapan Akaun Apple pada iPhone, atau di Google Play pada Android.",
          "Jika anda pembayar pelan keluarga, ahli lain akan kehilangan Syumul Pro.",
          "Pada iPhone, tekan \"Buang maklumat saya dari telefon ini\" di bahagian zakat dahulu, kerana sistem mungkin menyimpan butiran pembayar zakat selepas app dipadam.",
        ],
      ],
    },
  ],
};

export default function DeleteAccount() {
  return <LegalPage en={en} ms={ms} />;
}
