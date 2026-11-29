import type { Locale } from '@/lib/i18n';

export interface Experience {
  company: string;
  role: string;
  period: Record<Locale, string>;
  project: { slug: string; name: string };
  highlights: Record<Locale, readonly string[]>;
}

// Shared facts stay separate from translated descriptions.
export const experience = [
  {
    company: 'Mandiri Utama Finance',
    role: 'Software Engineer',
    period: { en: 'Jul 2025 – Present', id: 'Jul 2025 – Sekarang' },
    project: { slug: 'centralized-notification-system', name: 'Centralized Notification System' },
    highlights: {
      en: [
        'Gathered requirements from several teams and independently designed a notification system for the MUF Super App. Wrote API specifications and sequence diagrams to guide mini-app teams through integration.',
        'Led development of core Super Web App features from requirements analysis to deployment and coordinated integration with other application teams.',
      ],
      id: [
        'Menggali kebutuhan beberapa tim dan merancang sendiri sistem notifikasi untuk MUF Super App. Menyusun spesifikasi API dan diagram urutan interaksi sebagai panduan integrasi bagi tim mini app.',
        'Memimpin pengembangan fitur inti Super Web App dari analisis kebutuhan hingga deployment serta mengoordinasikan integrasi bersama tim aplikasi lain.',
      ],
    },
  },
  {
    company: 'Nusantara Duta Solusindo',
    role: 'Software Engineer',
    period: { en: 'Apr 2022 – Jun 2025', id: 'Apr 2022 – Jun 2025' },
    project: { slug: 'aroa', name: 'AROA — Bank SMBCI' },
    highlights: {
      en: [
        'Translated business requirements into functional specifications for AROA at Bank SMBCI. During Phase 2 testing, worked on-site with the bank to clarify expected behavior and trace issues across the frontend and backend.',
        'Coordinated fixes across a four-engineer team alongside the Technical Lead. Used JMeter to investigate slow API responses and Redis to cache frequently requested data, helping the team meet its release deadline.',
      ],
      id: [
        'Menerjemahkan kebutuhan bisnis menjadi spesifikasi fungsional untuk AROA di Bank SMBCI. Saat pengujian fase 2, bekerja langsung di kantor bank untuk memperjelas alur yang diharapkan dan menelusuri masalah di frontend dan backend.',
        'Bersama Technical Lead, mengoordinasikan perbaikan dalam tim beranggotakan empat engineer. Menguji respons API dengan JMeter dan menerapkan cache Redis untuk data yang sering diminta, sehingga tim dapat merilis aplikasi sesuai jadwal.',
      ],
    },
  },
] as const satisfies readonly Experience[];
