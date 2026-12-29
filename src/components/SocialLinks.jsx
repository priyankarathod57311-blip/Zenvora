import React from 'react'

const platforms = [
  { name: 'Instagram', className: 'instagram' },
  { name: 'Facebook', className: 'facebook' },
  { name: 'WhatsApp', className: 'whatsapp' }
]

function SocialIcon({ platform }) {
  if (platform === 'Instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="social-icon-dot" cx="17.6" cy="6.8" r="1" />
      </svg>
    )
  }

  if (platform === 'Facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.8 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.9-.1-1.7-.2-2.5-.2-3 0-5.1 1.8-5.1 5.2V10H7v3h2.5v8h4.3Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.2a8.6 8.6 0 0 0-7.4 13l-.9 4.1 4.2-1.1A8.6 8.6 0 1 0 12 3.2Z" />
      <path d="M9.1 8.1c-.3-.7-.6-.7-.9-.7h-.7c-.2 0-.6.1-.9.5-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.2 3.3c.2.2 2.1 3.3 5.1 4.4 2.5 1 3 .8 3.6.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.7-.4l-2-.9c-.3-.1-.5-.2-.7.2l-.9 1.1c-.2.2-.3.3-.7.1a8.4 8.4 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-.9-2.3Z" />
    </svg>
  )
}

function SocialLinks({ heading = 'Find us online' }) {
  return (
    <section className="social-links" aria-label="Social media profiles">
      <h2>{heading}</h2>
      <div className="social-platforms">
        {platforms.map(({ name, className }) => (
          <span className={`social-platform ${className}`} aria-disabled="true" key={name}>
            <span className="social-icon"><SocialIcon platform={name} /></span>
            <span>{name}</span>
          </span>
        ))}
      </div>
      <p>Profile links coming soon</p>
    </section>
  )
}

export default SocialLinks
