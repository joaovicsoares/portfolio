import type { SVGProps } from 'react'
import type { StackIconKey } from '../data/portfolio'

type IconProps = SVGProps<SVGSVGElement>

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  )
}

export function StackIcon({ icon, className = 'h-5 w-5' }: { icon: StackIconKey; className?: string }) {
  switch (icon) {
    case 'dotnet':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="16" rx="3" />
          <path d="M7.5 15V9l3.5 6V9" />
          <path d="M14 9h3.5" />
          <path d="M14 12h2.8" />
          <path d="M14 15h3.5" />
        </svg>
      )
    case 'react-ts':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'node':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 2.75 19.8 7.25v9.5L12 21.25l-7.8-4.5v-9.5L12 2.75Z" />
          <path d="M9.5 14.5V9.5l5 5V9.5" />
        </svg>
      )
    case 'python':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M12 3c-3.5 0-4 .9-4 2.8V8h4.5v1H6.2C4.3 9 3 10.3 3 12.8c0 2.4 1.3 3.2 3.2 3.2H8v-2.2c0-1.6 1.2-2.8 2.8-2.8h4.4c1.5 0 2.8-1.1 2.8-2.6V5.8C18 3.9 15.5 3 12 3Z" />
          <path d="M12 21c3.5 0 4-.9 4-2.8V16h-4.5v-1h6.3c1.9 0 3.2-1.3 3.2-3.8 0-2.4-1.3-3.2-3.2-3.2H16v2.2c0 1.6-1.2 2.8-2.8 2.8H8.8C7.3 13 6 14.1 6 15.6v2.6C6 20.1 8.5 21 12 21Z" />
        </svg>
      )
    case 'sql':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" />
          <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" />
        </svg>
      )
    case 'docker':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="10" width="3" height="3" />
          <rect x="7" y="10" width="3" height="3" />
          <rect x="10" y="10" width="3" height="3" />
          <rect x="7" y="7" width="3" height="3" />
          <rect x="10" y="7" width="3" height="3" />
          <rect x="10" y="4" width="3" height="3" />
          <rect x="13" y="10" width="3" height="3" />
          <path d="M2.5 13h15.2c1.4 0 2.5-.5 3.3-1.6-.9-.4-1.8-.3-2.5.2-.2-1-.9-1.7-1.9-2" />
          <path d="M2.5 13c.3 3.9 2.9 6.5 7.6 6.5 4.8 0 8.2-2.2 9.6-6.5" />
        </svg>
      )
    case 'rest':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M7 8 3 12l4 4" />
          <path d="m17 8 4 4-4 4" />
          <path d="m14 4-4 16" />
        </svg>
      )
    case 'automation':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="12" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M8.5 6h3.5a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2" />
          <path d="M8.5 18h3.5a2 2 0 0 0 2-2v-2" />
        </svg>
      )
  }
}
