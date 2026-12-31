import { NavLink } from 'react-router-dom';
import { FOOTER_GROUPS, SITE_TEXT } from '../data/content';

export function Footer() {
  return (
    <footer className="w-full bg-primary text-on-primary">
      <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 md:py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="space-y-1.5 md:max-w-[260px]">
            <p
              className="text-lg font-extrabold tracking-tight text-on-primary"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {SITE_TEXT.schoolName}
            </p>
            <p className="text-sm text-on-primary/85">{SITE_TEXT.city}</p>
          </div>

          <nav
            aria-label={SITE_TEXT.footerNavAriaLabel}
            className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 md:gap-x-12"
          >
            {FOOTER_GROUPS.map((group) => (
              <div key={group.id} className="space-y-3">
                <h2
                  className="text-sm font-bold tracking-wide text-on-primary"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {group.heading}
                </h2>
                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <NavLink
                        to={link.to}
                        end={link.to === '/'}
                        className={({ isActive }) =>
                          `rounded-md text-sm transition-colors hover:text-on-primary hover:underline hover:underline-offset-4 ${
                            isActive
                              ? 'font-semibold text-on-primary underline decoration-2 underline-offset-4'
                              : 'font-medium text-on-primary/85'
                          }`
                        }
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 border-t border-on-primary/20 pt-6">
          <p className="text-xs leading-relaxed text-on-primary/85 sm:text-sm">
            {SITE_TEXT.footerDisclaimer}
          </p>
        </div>
      </div>
    </footer>
  );
}
