import { useEffect } from 'react'

export function usePageTitle(title: string) {
  useEffect(() => {
    const base = 'Novaro Group UG'
    document.title = title === base ? base : `${title} | ${base}`
  }, [title])
}
