import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Globe, Plus } from 'lucide-react'
import { isUsableUrl } from '../utils/links'
import {
  DiscordIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from './BrandIcons'

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  discord: DiscordIcon,
}

/**
 * One social entry. It renders one of three ways:
 * - a real URL becomes a link that opens in a new tab
 * - a `copyable` handle (e.g. Discord) becomes a button that copies it
 * - anything else falls back to a "link not added yet" placeholder
 */
function SocialItem({ social, iconOnly }) {
  const [copied, setCopied] = useState(false)
  const Icon = iconMap[social.icon] ?? Globe
  const hasUrl = isUsableUrl(social.url)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(social.value)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard access can be blocked; the handle is still visible on screen.
    }
  }

  if (hasUrl) {
    return (
      <a
        className={`social-link social-link--${social.icon}`}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon size={18} aria-hidden="true" />
        {iconOnly ? (
          <span className="sr-only">{social.label} (opens in a new tab)</span>
        ) : (
          <span>{social.label}</span>
        )}
        {!iconOnly && (
          <ArrowUpRight
            className="social-link__arrow"
            size={15}
            aria-hidden="true"
          />
        )}
      </a>
    )
  }

  if (social.copyable && social.value) {
    return (
      <button
        type="button"
        className={`social-link social-link--${social.icon} social-link--copy`}
        onClick={handleCopy}
        title={`Copy ${social.label} handle: ${social.value}`}
        aria-label={`Copy ${social.label} handle ${social.value}`}
        data-copied={copied ? 'true' : undefined}
      >
        <span className="sr-only" aria-live="polite">
          {copied ? `${social.label} handle copied to clipboard` : ''}
        </span>
        <Icon size={18} aria-hidden="true" />
        {iconOnly ? (
          <>
            <span className="sr-only">
              {copied ? `${social.label} handle copied` : `Copy ${social.label} handle`}
            </span>
            {copied ? (
              <Check className="social-link__copied" size={13} aria-hidden="true" />
            ) : null}
          </>
        ) : (
          <>
            <span className="social-link__handle">{social.value}</span>
            <span className="social-link__status social-link__status--copy" aria-hidden="true">
              {copied ? 'copied' : 'copy'}
            </span>
            {copied ? (
              <Check className="social-link__copied" size={14} aria-hidden="true" />
            ) : (
              <Copy className="social-link__arrow" size={14} aria-hidden="true" />
            )}
          </>
        )}
      </button>
    )
  }

  return (
    <span
      className="social-link social-link--placeholder"
      title={social.placeholder ?? `Add your ${social.label} URL in src/data/profile.js`}
    >
      <Icon size={18} aria-hidden="true" />
      {iconOnly ? (
        <span className="sr-only">{social.label} link not added yet</span>
      ) : (
        <>
          <span>{social.label}</span>
          <span className="social-link__status">add link</span>
          <Plus size={14} aria-hidden="true" />
        </>
      )}
    </span>
  )
}

export default function SocialLinks({ socials, iconOnly = false, className = '' }) {
  return (
    <ul
      className={`socials ${iconOnly ? 'socials--icons' : ''} ${className}`.trim()}
      aria-label="Social links"
    >
      {socials.map((social, index) => (
        <li key={`${social.label}-${index}`}>
          <SocialItem social={social} iconOnly={iconOnly} />
        </li>
      ))}
    </ul>
  )
}
