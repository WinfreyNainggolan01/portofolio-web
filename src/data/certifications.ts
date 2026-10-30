import type { CertificationItem } from '../types/portfolio';

import certVsgaPdf from '../assets/certification/cert-bnsp-associate-data-scientist.pdf';
import certAzureAiPdf from '../assets/certification/cert-azure-ai-fundamentals.pdf';
import certCiscoJsPdf from '../assets/certification/cert-cisco-javascript-essential-2-.pdf';
import certDicodingBackendPdf from '../assets/certification/cert-build-backend.pdf';
import certMyskillSqlPdf from '../assets/certification/cert-sql-for-analytics.pdf';
import certLaravelSewaPdf from '../assets/certification/cert-web-development-sewa-barang.pdf';

import logoBnsp from '../assets/certification/logo-bnsp.jpg';
import logoMicrosoft from '../assets/certification/logo-microsoft.jpg';
import logoCisco from '../assets/certification/logo-cisco.jpg';
import logoDicoding from '../assets/certification/logo-dicoding.jpg';
import logoMyskill from '../assets/certification/logo-myskill.jpg';
import logoBwa from '../assets/certification/logo-bwa.jpg';

export const certificationsData: CertificationItem[] = [
  {
    id: 'cert-vsga-ds',
    name: 'Associate Data Scientist',
    issuer: 'Digital Talent Scholarship – Vocational School Graduate Academy (BNSP)',
    issueDate: '2025',
    badgeType: 'default',
    credentialUrl: 'https://digitalent.kominfo.go.id',
    certificatePdf: certVsgaPdf,
    logoImage: logoBnsp,
  },
  {
    id: 'cert-azure-ai',
    name: 'Microsoft Azure AI Fundamentals',
    issuer: 'Microsoft',
    issueDate: '2024',
    badgeType: 'default',
    credentialUrl: 'https://learn.microsoft.com',
    certificatePdf: certAzureAiPdf,
    logoImage: logoMicrosoft,
  },
  {
    id: 'cert-cisco-js',
    name: 'JavaScript Essentials 2',
    issuer: 'CISCO Networking Academy',
    issueDate: '2024',
    badgeType: 'default',
    credentialUrl: 'https://www.netacad.com',
    certificatePdf: certCiscoJsPdf,
    logoImage: logoCisco,
  },
  {
    id: 'cert-dicoding-backend',
    name: 'Learning to Build Beginner Back-End Applications',
    issuer: 'Dicoding Indonesia',
    issueDate: '2024',
    badgeType: 'default',
    credentialUrl: 'https://www.dicoding.com',
    certificatePdf: certDicodingBackendPdf,
    logoImage: logoDicoding,
  },
  {
    id: 'cert-myskill-sql',
    name: 'SQL for Data Analysis',
    issuer: 'MySkill',
    issueDate: '2024',
    badgeType: 'default',
    credentialUrl: 'https://myskill.id',
    certificatePdf: certMyskillSqlPdf,
    logoImage: logoMyskill,
  },
  {
    id: 'cert-laravel-sewa',
    name: 'Web Development Laravel 11, Filament, MySQL',
    issuer: 'Build With Angga',
    issueDate: '2024',
    badgeType: 'default',
    credentialUrl: 'https://github.com/WinfreyNainggolan01',
    certificatePdf: certLaravelSewaPdf,
    logoImage: logoBwa,
  },
];
