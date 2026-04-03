import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/navigation'
import { Logo } from './Logo'
import { ButtonLink } from './ButtonLink'

function linkClass(isActive: boolean) {
  return `text-sm font-medium transition-colors ${
    isActive ? 'text-novaro-accent' : 'text-slate-600 hover:text-novaro-primary'
  }`
}

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex lg:gap-8" aria-label="Hauptnavigation">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => linkClass(isActive)}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <ButtonLink to="/karriere" variant="secondary" className="!py-2.5 !px-4 !text-sm">
            Bewerben
          </ButtonLink>
          <ButtonLink to="/angebot" className="!py-2.5 !px-5 !text-sm">
            Personal anfragen
          </ButtonLink>
        </div>
        <button
          type="button"
          className="inline-flex rounded-lg border border-slate-200 p-2 text-novaro-primary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
          <span className="sr-only">Menü</span>
        </button>
      </div>
      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 ${isActive ? 'bg-slate-100 text-novaro-accent' : 'text-novaro-primary'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-4">
              <ButtonLink to="/angebot" className="text-center" onClick={() => setOpen(false)}>
                Personal anfragen
              </ButtonLink>
              <ButtonLink to="/karriere" variant="secondary" className="text-center" onClick={() => setOpen(false)}>
                Bewerben
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
