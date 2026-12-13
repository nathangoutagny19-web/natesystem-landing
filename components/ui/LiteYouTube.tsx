'use client'

import { useState } from 'react'
import { useLang } from '@/components/providers/LangProvider'

/**
 * Privacy-friendly YouTube embed. Shows the thumbnail (no third-party cookies,
 * so Iubenda autoblocking never empties it); the real iframe only loads on click.
 * Also faster than a raw iframe. Reused across home / sector pages / resources.
 *
 * Sous-titres : les vidéos sont parlées en français. Sous /en, l'embed demande
 * l'affichage des sous-titres et la piste anglaise. Ça ne suffit que si une
 * piste anglaise existe sur la vidéo : aujourd'hui les deux n'ont qu'une piste
 * française auto-générée, et l'anglais dépend donc de la traduction
 * automatique de YouTube. La correction durable est de téléverser une vraie
 * piste anglaise dans YouTube Studio.
 */
export default function LiteYouTube({
  id,
  title,
  vertical = false,
  start,
}: {
  id: string
  title: string
  /** Vertical (9:16) Shorts use the oar2 thumbnail; default is the 16:9 maxres. */
  vertical?: boolean
  /** Seconde de départ. Sert à sauter une intro que le visiteur n'a pas à subir. */
  start?: number
}) {
  const { lang } = useLang()
  const [loaded, setLoaded] = useState(false)
  const captions = lang === 'fr' ? '' : `&cc_load_policy=1&cc_lang_pref=${lang}&hl=${lang}`
  const from = start ? `&start=${start}` : ''
  const thumb = vertical
    ? `https://i.ytimg.com/vi/${id}/oar2.jpg`
    : `https://i.ytimg.com/vi_webp/${id}/maxresdefault.webp`

  if (loaded) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1${captions}${from}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        className="absolute inset-0 w-full h-full"
        style={{ borderRadius: 12, border: 0 }}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={title}
      className="absolute inset-0 w-full h-full group"
      style={{ borderRadius: 12, border: 0, padding: 0, cursor: 'pointer', background: '#000' }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={thumb}
        alt={title}
        loading="lazy"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: 'cover', transition: 'transform 0.5s ease', opacity: 0.9 }}
        onError={(e) => {
          /* WebP en grand (deux fois plus léger que le JPEG), sinon le JPEG en
             grand, sinon la petite image que YouTube a toujours. */
          const img = e.target as HTMLImageElement
          if (img.src.includes('hqdefault')) return
          img.src = img.src.includes('/vi_webp/')
            ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
            : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
        }}
      />
      <span
        className="absolute left-1/2 top-1/2"
        style={{
          transform: 'translate(-50%, -50%)',
          width: 68,
          height: 48,
          borderRadius: 12,
          background: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
      </span>
    </button>
  )
}
