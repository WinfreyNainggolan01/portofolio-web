import React from 'react';
import {
  siPython,
  siJavascript,
  siTypescript,
  siDart,
  siKotlin,
  siDotnet,
  siC,
  siPhp,
  siReact,
  siFlutter,
  siTailwindcss,
  siNodedotjs,
  siFastapi,
  siLaravel,
  siDocker,
  siGit,
  siPostgresql,
  siMysql,
  siNeo4j,
} from 'simple-icons';
import { Network } from 'lucide-react';

interface TechIconProps {
  id: string;
  name: string;
  size?: number;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({ id, name, size = 28, className = 'tech-icon-svg' }) => {
  switch (id) {
    case 'python':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siPython.hex}`}>
          <title>{name}</title>
          <path d={siPython.path} />
        </svg>
      );
    case 'js':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siJavascript.hex}`}>
          <title>{name}</title>
          <path d={siJavascript.path} />
        </svg>
      );
    case 'ts':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siTypescript.hex}`}>
          <title>{name}</title>
          <path d={siTypescript.path} />
        </svg>
      );
    case 'dart':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siDart.hex}`}>
          <title>{name}</title>
          <path d={siDart.path} />
        </svg>
      );
    case 'kotlin':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siKotlin.hex}`}>
          <title>{name}</title>
          <path d={siKotlin.path} />
        </svg>
      );
    case 'java':
      return (
        <svg role="img" viewBox="0 0 128 128" width={size} height={size} className={className}>
          <title>{name}</title>
          <path fill="#5382A1" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
          <path fill="#E76F00" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
          <path fill="#5382A1" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468z" />
          <path fill="#E76F00" d="M78.685 40.597c4.226 4.771-.853 9.539-.853 9.539s11.597-5.945 6.375-13.398c-5.127-7.322-7.891-10.957 12.222-23.513 0 0-33.404 8.473-17.744 27.372z" />
        </svg>
      );
    case 'csharp':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siDotnet.hex}`}>
          <title>{name}</title>
          <path d={siDotnet.path} />
        </svg>
      );
    case 'clang':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siC.hex}`}>
          <title>{name}</title>
          <path d={siC.path} />
        </svg>
      );
    case 'php':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siPhp.hex}`}>
          <title>{name}</title>
          <path d={siPhp.path} />
        </svg>
      );
    case 'react':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siReact.hex}`}>
          <title>{name}</title>
          <path d={siReact.path} />
        </svg>
      );
    case 'flutter':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siFlutter.hex}`}>
          <title>{name}</title>
          <path d={siFlutter.path} />
        </svg>
      );
    case 'tailwind':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siTailwindcss.hex}`}>
          <title>{name}</title>
          <path d={siTailwindcss.path} />
        </svg>
      );
    case 'nodejs':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siNodedotjs.hex}`}>
          <title>{name}</title>
          <path d={siNodedotjs.path} />
        </svg>
      );
    case 'fastapi':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siFastapi.hex}`}>
          <title>{name}</title>
          <path d={siFastapi.path} />
        </svg>
      );
    case 'laravel':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siLaravel.hex}`}>
          <title>{name}</title>
          <path d={siLaravel.path} />
        </svg>
      );
    case 'restapi':
      return (
        <div style={{ color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Network size={size} strokeWidth={2.2} />
        </div>
      );
    case 'docker':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siDocker.hex}`}>
          <title>{name}</title>
          <path d={siDocker.path} />
        </svg>
      );
    case 'git':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siGit.hex}`}>
          <title>{name}</title>
          <path d={siGit.path} />
        </svg>
      );
    case 'postgres':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siPostgresql.hex}`}>
          <title>{name}</title>
          <path d={siPostgresql.path} />
        </svg>
      );
    case 'mysql':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siMysql.hex}`}>
          <title>{name}</title>
          <path d={siMysql.path} />
        </svg>
      );
    case 'neo4j':
      return (
        <svg role="img" viewBox="0 0 24 24" width={size} height={size} className={className} fill={`#${siNeo4j.hex}`}>
          <title>{name}</title>
          <path d={siNeo4j.path} />
        </svg>
      );
    default:
      return <span className="tech-badge-initial default-bg">{name.substring(0, 2)}</span>;
  }
};
