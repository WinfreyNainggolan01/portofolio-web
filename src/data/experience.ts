import type { ExperienceItem } from '../types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-tera',
    role: 'Application Developer Intern',
    organization: 'PT Tera Multi Wahana – South Jakarta',
    startDate: 'Feb 2025',
    endDate: 'Dec 2025',
    duration: '10 months',
    current: true,
    categoryIcon: 'building',
    highlights: [
      'Developed a Sales Force Automation (SFA) mobile application for sales tracking and reporting.',
      'Maintained a Distribution Management System (DMS) web application by integrating new features and designing custom RDLC reports.',
    ],
  },
  {
    id: 'exp-ta-alpro',
    role: 'Teaching Assistant - Algorithms & Data Structures',
    organization: 'Del Institute of Technology',
    startDate: 'Aug 2024',
    endDate: 'Dec 2024',
    duration: '5 months',
    current: false,
    categoryIcon: 'university',
    highlights: [
      'Taught advanced data structures (linked list, stack, tree, graph, heap) to help students design complex algorithms.',
      'Mentored students during lab sessions and evaluated algorithmic problem-solving tasks.',
    ],
  },
  {
    id: 'exp-ta-procedural',
    role: 'Teaching Assistant - Procedural Programming',
    organization: 'Del Institute of Technology',
    startDate: 'Jan 2024',
    endDate: 'May 2024',
    duration: '5 months',
    current: false,
    categoryIcon: 'university',
    highlights: [
      'Taught procedural programming principles using the C language to build robust software foundations.',
      'Identified runtime/syntax errors and guided students in structured troubleshooting and debugging.',
    ],
  },
  {
    id: 'exp-ta-calculus',
    role: 'Teaching Assistant - Calculus Mathematics',
    organization: 'Del Institute of Technology',
    startDate: 'Aug 2023',
    endDate: 'Dec 2023',
    duration: '5 months',
    current: false,
    categoryIcon: 'briefcase',
    highlights: [
      'Guided students in understanding core calculus concepts (limits, derivatives, integrals) applied to engineering problems.',
      'Assisted students in identifying problem bottlenecks and provided structured guidance to sharpen analytical skills.',
    ],
  },
];
