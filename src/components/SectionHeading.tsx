import type { ReactNode } from 'react'

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string
  eyebrow?: string
  title: string
  description?: ReactNode
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-wider text-novaro-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-3 text-3xl font-bold tracking-tight text-novaro-primary sm:text-4xl lg:text-[2.35rem] lg:leading-snug"
      >
        {title}
      </h2>
      {description ? (
        <div className="mt-4 text-lg text-slate-600">{description}</div>
      ) : null}
    </div>
  )
}
