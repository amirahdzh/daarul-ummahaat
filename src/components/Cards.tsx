import Link from 'next/link'

import { dateBadge, formatHijriDate, formatShortDate } from '@/lib/format'
import { PROGRAM_STATUS } from '@/lib/labels'
import { asDoc } from '@/lib/media'
import type { Event, EventCategory, Program, ProgramCategory } from '@/payload-types'

import { CalendarIcon, PinIcon } from './icons'
import { Photo } from './Photo'

export function ProgramCard({ program }: { program: Program }) {
  const category = asDoc<ProgramCategory>(program.category)
  const image = asDoc(program.featuredImage)
  const status = PROGRAM_STATUS[program.programStatus]
  return (
    <article className="program-entry">
      {image && (
        <div className="program-entry__photo">
          <Photo media={image} sizes="(min-width: 1040px) 33vw, (min-width: 680px) 50vw, 100vw" />
        </div>
      )}
      <div className="program-entry__body">
        <div className="entry-labels">
          {category && <span>{category.name}</span>}
          {program.programStatus !== 'active' && (
            <span className={`chip ${status.className}`}>{status.label}</span>
          )}
        </div>
        <h3 className="entry-title">
          <Link href={`/programs/${program.slug}`}>{program.name}</Link>
        </h3>
        <p className="card__text">{program.shortDescription}</p>
        <span className="entry-action" aria-hidden="true">
          Baca selengkapnya
        </span>
      </div>
    </article>
  )
}

export function EventCard({
  event,
  hijriAdjustment = 0,
}: {
  event: Event
  hijriAdjustment?: number
}) {
  const category = asDoc<EventCategory>(event.category)
  const image = asDoc(event.featuredImage)
  const badge = dateBadge(event.eventDate)
  return (
    <article className="agenda-entry">
      <div className="agenda-date" aria-hidden="true">
        <span>{badge.day}</span>
        <span>{badge.month.charAt(0) + badge.month.slice(1).toLowerCase()}</span>
      </div>
      <div className="agenda-entry__story">
        {category && <p className="entry-labels">{category.name}</p>}
        <h3 className="entry-title">
          <Link href={`/events/${event.slug}`}>{event.name}</Link>
        </h3>
        {event.shortDescription && <p className="card__text">{event.shortDescription}</p>}
        <span className="entry-action" aria-hidden="true">
          Lihat detail acara
        </span>
      </div>
      <div className="agenda-entry__facts">
        <p className="meta">
          <CalendarIcon />
          <span>
            <span className="visually-hidden">Tanggal: </span>
            {formatShortDate(event.eventDate)}
            {event.eventTime ? `, ${event.eventTime}` : ''}
          </span>
        </p>
        <p className="meta meta--sub">
          <span className="visually-hidden">Tanggal Hijriah: </span>
          {formatHijriDate(event.eventDate, hijriAdjustment)}
        </p>
        {event.location && (
          <p className="meta">
            <PinIcon />
            <span>
              <span className="visually-hidden">Lokasi: </span>
              {event.location}
            </span>
          </p>
        )}
      </div>
      {image && (
        <div className="agenda-entry__photo">
          <Photo media={image} sizes="(min-width: 680px) 155px, 80px" />
        </div>
      )}
    </article>
  )
}
