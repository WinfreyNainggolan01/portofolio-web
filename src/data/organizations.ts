import type { OrganizationItem } from '../types/portfolio';

import mpmImg from '../assets/organization/orga-mpm-itdel.jpg';
import kpuImg from '../assets/organization/orga_ketua_KPU.jpg';

export const organizationsData: OrganizationItem[] = [
  {
    id: 'mpm-it-del',
    name: 'Majelis Perwakilan Mahasiswa (MPM IT Del)',
    abbreviation: 'MPM IT Del',
    role: 'Chairman (Komisi B: Finance & Logistics)',
    period: 'Jul 2023 - Dec 2025',
    durationSummary: '2 tahun 6 bulan',
    type: 'Legislatif & Yudikatif',
    description:
      'Memimpin pengawasan anggaran, tata kelola logistik organisasi kemahasiswaan, dan audit transparansi keuangan seluruh BEM serta UKM di Institut Teknologi Del.',
    coverImage: mpmImg,
    tags: ['Leadership', 'Budget Auditing', 'Governance', 'Policy Making'],
    highlights: [
      'Menjabat sebagai Ketua Komisi B Bidang Keuangan dan Logistik (Nov 2024 - Des 2025).',
      'Mengawasi dan mengaudit alokasi anggaran BEM di kampus.',
      'Memastikan sarana dan prasarana digunakan dengan adil oleh seluruh mahasiswa.'
    ],
    photos: [
      {
        id: 'mpm-meeting',
        url: '/assets/organizations/mpm_2.jpg',
        title: 'Rapat Kerja Komisi B Keuangan & Logistik',
        caption: 'Evaluasi audit laporan keuangan dan standarisasi logistik bersama pimpinan komite.',
        date: 'Maret 2025'
      }
    ]
  },
  {
    id: 'kpu-it-del',
    name: 'Komisi Pemilihan Umum (KPU IT Del)',
    abbreviation: 'KPU IT Del',
    role: 'Chairman of General Election Commission',
    period: 'May 2024 - Nov 2024',
    durationSummary: '7 bulan',
    type: 'Badan Independen Pemilu',
    description:
      'Bertanggung jawab penuh atas penyelenggaraan Pemilihan Umum Ketua dan Wakil Ketua BEM Institut Teknologi Del yang jujur, adil, transparan, dan terstruktur.',
    coverImage: kpuImg,
    tags: ['Chief Executive', 'Public Administration', 'Event Management'],
    highlights: [
      'Memimpin seluruh rangkaian pemilu kampus mulai dari verifikasi calon, kampanye terbuka, hingga pemungutan suara.',
      'Menginisiasi debat kandidat terbuka dengan live moderation dan panel juri independen.',
      'Memastikan integritas rekapitulasi surat suara dengan sistem pengawasan berlapis tanpa sengketa.'
    ],
    photos: [
      {
        id: 'kpu-cover',
        url: kpuImg,
        title: 'Pusat Pemungutan Suara Kampus',
        caption: 'Pengawasan langsung bilik pemungutan suara umum mahasiswa di auditorium utama kampus.',
        date: 'Oktober 2024'
      },
      {
        id: 'kpu-debate',
        url: kpuImg,
        title: 'Debat Terbuka Calon Presma IT Del',
        caption: 'Pelaksanaan panggung debat terbuka calon presiden mahasiswa yang disaksikan ratusan mahasiswa.',
        date: 'September 2024'
      }
    ]
  }
];
