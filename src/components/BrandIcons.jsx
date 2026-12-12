/**
 * GitHub, LinkedIn, Instagram and Discord were removed from Lucide's icon
 * set, so these brand marks are small local SVGs. They inherit `currentColor`
 * like Lucide icons.
 */
export function GitHubIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.8 0 .27.18.6.69.49A10.01 10.01 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

export function LinkedInIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}

export function InstagramIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function DiscordIcon({ size = 18, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M19.27 5.33A16.6 16.6 0 0 0 15.17 4.1a.06.06 0 0 0-.07.03c-.18.32-.38.73-.52 1.05a15.4 15.4 0 0 0-4.56 0 10.6 10.6 0 0 0-.53-1.05.06.06 0 0 0-.07-.03A16.5 16.5 0 0 0 5.32 5.33a.06.06 0 0 0-.03.02C2.75 9.22 2.05 13 2.4 16.74a.07.07 0 0 0 .03.05 16.7 16.7 0 0 0 5.02 2.53.06.06 0 0 0 .07-.02c.39-.53.73-1.08 1.03-1.67a.06.06 0 0 0-.03-.08 11 11 0 0 1-1.57-.75.06.06 0 0 1 0-.1c.1-.08.21-.16.31-.24a.06.06 0 0 1 .06-.01c3.29 1.5 6.86 1.5 10.11 0a.06.06 0 0 1 .07.01c.1.08.2.16.31.24a.06.06 0 0 1 0 .1c-.5.3-1.03.54-1.58.75a.06.06 0 0 0-.03.08c.31.59.65 1.14 1.03 1.67a.06.06 0 0 0 .07.02 16.65 16.65 0 0 0 5.03-2.53.07.07 0 0 0 .03-.05c.42-4.32-.7-8.07-2.95-11.39a.05.05 0 0 0-.03-.02ZM8.68 14.48c-.99 0-1.8-.9-1.8-2.02 0-1.11.8-2.02 1.8-2.02 1.01 0 1.82.92 1.8 2.02 0 1.11-.8 2.02-1.8 2.02Zm6.65 0c-.99 0-1.8-.9-1.8-2.02 0-1.11.8-2.02 1.8-2.02 1.01 0 1.82.92 1.8 2.02 0 1.11-.79 2.02-1.8 2.02Z" />
    </svg>
  )
}
