"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
    ];




type Props = {}

export default function Nav({}: Props) {

    const pathname = usePathname();


  return (
    <header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-6 border-b border-rule bg-white/90 px-6 py-5 backdrop-blur md:px-12 ">
        <Link href="/" className="text-lg font-display font-bold md:text-xl">
        Abdoulaye Tamba
        </Link>
        <nav>
                    <ul className="flex gap-6 text-sm">
          {links.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "border-b border-accent pb-0.5 text-ink "
                      : "pb-0.5 text-muted transition-colors hover:text-ink"
                  }
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
        </nav>
    </header>
  )
}