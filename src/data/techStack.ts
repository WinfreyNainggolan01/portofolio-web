import type { TechnologyItem } from '../types/portfolio';

export const techStackData: TechnologyItem[] = [
  // Languages
  { id: 'python', name: 'Python', category: 'Languages' },
  { id: 'js', name: 'JavaScript', category: 'Languages' },
  { id: 'ts', name: 'TypeScript', category: 'Languages' },
  { id: 'dart', name: 'Dart', category: 'Languages' },
  { id: 'kotlin', name: 'Kotlin', category: 'Languages' },
  { id: 'java', name: 'Java', category: 'Languages' },
  { id: 'csharp', name: 'C# / .NET', category: 'Languages' },
  { id: 'clang', name: 'C', category: 'Languages' },
  { id: 'php', name: 'PHP', category: 'Languages' },

  // Frontend & Mobile
  { id: 'react', name: 'React', category: 'Frontend' },
  { id: 'flutter', name: 'Flutter', category: 'Frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend' },

  // Backend
  { id: 'nodejs', name: 'Node.js', category: 'Backend' },
  { id: 'fastapi', name: 'FastAPI', category: 'Backend' },
  { id: 'laravel', name: 'Laravel', category: 'Backend' },
  { id: 'restapi', name: 'REST API', category: 'Backend' },

  // DevOps & Cloud
  { id: 'docker', name: 'Docker', category: 'DevOps' },
  { id: 'git', name: 'Git', category: 'DevOps' },

  // Database
  { id: 'postgres', name: 'PostgreSQL', category: 'Database' },
  { id: 'mysql', name: 'MySQL', category: 'Database' },
  { id: 'neo4j', name: 'Neo4j Graph DB', category: 'Database' },

];

export const techCategories = ['All', 'Languages', 'Frontend', 'Backend', 'DevOps', 'Database'] as const;
