import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { buildWhatsAppUrl } from '../config/site';
import { NAV_MENU, SITE_TEXT } from '../data/content';
import { getActiveGroupIds, isGroupActive, isPathActive } from '../utils/navigation';
import {
  BrandMonogram,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  WhatsAppIcon,
} from './Icons';

export function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null);
  const [expandedMobileGroups, setExpandedMobileGroups] = useState<string[]>(() =>
    getActiveGroupIds(pathname, NAV_MENU),
  );

  const navRef = useRef<HTMLElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const groupButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const openedByHoverRef = useRef<string | null>(null);

  const waUrl = buildWhatsAppUrl();

  const closeDesktopDropdown = () => {
    setOpenDesktopGroup(null);
    openedByHoverRef.current = null;
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMenuOpen((prev) => {
      const next = !prev;
      if (next) {
        setExpandedMobileGroups(getActiveGroupIds(pathname, NAV_MENU));
      }
      return next;
    });
  };

  const toggleMobileGroup = (groupId: string) => {
    setExpandedMobileGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId],
    );
  };

  useEffect(() => {
    setOpenDesktopGroup(null);
    setMenuOpen(false);
    openedByHoverRef.current = null;
  }, [pathname]);

  useEffect(() => {
    if (!openDesktopGroup) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (navRef.current && target && !navRef.current.contains(target)) {
        setOpenDesktopGroup(null);
        openedByHoverRef.current = null;
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [openDesktopGroup]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        mobileToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1120px] items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          onClick={() => {
            closeDesktopDropdown();
            closeMobileMenu();
          }}
          aria-label={SITE_TEXT.homeAriaLabel}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1 transition-opacity hover:opacity-90"
        >
          <BrandMonogram className="h-9 w-9 shrink-0" />
          <span
            className="text-base font-extrabold tracking-tight text-primary xl:text-lg"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {SITE_TEXT.schoolName}
          </span>
        </Link>

        <nav
          ref={navRef}
          aria-label={SITE_TEXT.navAriaLabel}
          className="hidden items-center gap-3 lg:flex xl:gap-5"
        >
          <ul className="flex items-center gap-2 xl:gap-3.5">
            {NAV_MENU.map((item) => {
              if (item.type === 'link') {
                const active = isPathActive(pathname, item.to);
                return (
                  <li key={item.id} className="shrink-0">
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={closeDesktopDropdown}
                      className={`inline-flex items-center whitespace-nowrap rounded-md border-b-2 px-1 py-1.5 text-[13px] transition-colors xl:text-sm ${
                        active
                          ? 'border-accent font-semibold text-primary'
                          : 'border-transparent font-medium text-text hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              const isOpen = openDesktopGroup === item.id;
              const groupActive = isGroupActive(pathname, item.children);
              const panelId = `desktop-dropdown-${item.id}`;

              return (
                <li
                  key={item.id}
                  className="relative shrink-0"
                  onMouseEnter={() => {
                    if (openDesktopGroup !== item.id) {
                      openedByHoverRef.current = item.id;
                      setOpenDesktopGroup(item.id);
                    }
                  }}
                  onMouseLeave={() => {
                    if (openDesktopGroup === item.id) {
                      openedByHoverRef.current = null;
                      setOpenDesktopGroup(null);
                    }
                  }}
                  onBlur={(event) => {
                    const nextTarget = event.relatedTarget as Node | null;
                    if (!event.currentTarget.contains(nextTarget)) {
                      if (openDesktopGroup === item.id) {
                        openedByHoverRef.current = null;
                        setOpenDesktopGroup(null);
                      }
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape' && isOpen) {
                      event.stopPropagation();
                      openedByHoverRef.current = null;
                      setOpenDesktopGroup(null);
                      groupButtonRefs.current[item.id]?.focus();
                    }
                  }}
                >
                  <button
                    ref={(el) => {
                      groupButtonRefs.current[item.id] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-controls={panelId}
                    onClick={(event) => {
                      const isKeyboardClick = event.detail === 0;
                      if (!isKeyboardClick && openedByHoverRef.current === item.id) {
                        openedByHoverRef.current = null;
                        setOpenDesktopGroup(item.id);
                        return;
                      }
                      openedByHoverRef.current = null;
                      setOpenDesktopGroup((prev) => (prev === item.id ? null : item.id));
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-md border-b-2 px-1 py-1.5 text-[13px] transition-colors xl:text-sm ${
                      groupActive
                        ? 'border-accent font-semibold text-primary'
                        : 'border-transparent font-medium text-text hover:text-primary'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full z-50 pt-2">
                      <ul
                        id={panelId}
                        className="min-w-[200px] rounded-[12px] border border-surface bg-background p-1.5 shadow-soft"
                      >
                        {item.children.map((child) => {
                          const childActive = isPathActive(pathname, child.to);
                          return (
                            <li key={child.to}>
                              <NavLink
                                to={child.to}
                                onClick={closeDesktopDropdown}
                                className={`block whitespace-nowrap rounded-lg border-l-2 px-3 py-2 text-sm transition-colors ${
                                  childActive
                                    ? 'border-accent bg-surface font-semibold text-primary'
                                    : 'border-transparent font-medium text-text hover:bg-surface hover:text-primary'
                                }`}
                              >
                                {child.label}
                              </NavLink>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={SITE_TEXT.whatsappAriaLabel}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-accent px-3.5 py-2 text-[13px] font-semibold text-on-accent shadow-soft transition-all hover:-translate-y-0.5 hover:brightness-95 xl:px-4 xl:py-2.5 xl:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{SITE_TEXT.whatsappCta}</span>
          </a>
        </nav>

        <button
          ref={mobileToggleRef}
          type="button"
          onClick={toggleMobileMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={
            menuOpen ? SITE_TEXT.closeMenuAriaLabel : SITE_TEXT.openMenuAriaLabel
          }
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-surface bg-background text-primary transition-colors hover:bg-surface lg:hidden"
        >
          {menuOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label={SITE_TEXT.navAriaLabel}
          className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-surface bg-background px-4 pb-5 pt-3 shadow-soft lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_MENU.map((item) => {
              if (item.type === 'link') {
                const active = isPathActive(pathname, item.to);
                return (
                  <li key={item.id}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={closeMobileMenu}
                      className={`block rounded-lg border-l-4 px-3 py-2.5 text-sm transition-colors ${
                        active
                          ? 'border-accent bg-surface font-semibold text-primary'
                          : 'border-transparent font-medium text-text hover:bg-surface hover:text-primary'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                );
              }

              const expanded = expandedMobileGroups.includes(item.id);
              const groupActive = isGroupActive(pathname, item.children);
              const panelId = `mobile-group-${item.id}`;

              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => toggleMobileGroup(item.id)}
                    className={`flex w-full items-center justify-between rounded-lg border-l-4 px-3 py-2.5 text-left text-sm transition-colors ${
                      groupActive
                        ? 'border-accent bg-surface font-semibold text-primary'
                        : 'border-transparent font-medium text-text hover:bg-surface hover:text-primary'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {expanded && (
                    <ul
                      id={panelId}
                      className="mt-1 flex flex-col gap-0.5 pl-4"
                    >
                      {item.children.map((child) => {
                        const childActive = isPathActive(pathname, child.to);
                        return (
                          <li key={child.to}>
                            <NavLink
                              to={child.to}
                              onClick={closeMobileMenu}
                              className={`block rounded-lg border-l-2 px-3 py-2 text-sm transition-colors ${
                                childActive
                                  ? 'border-accent bg-surface font-semibold text-primary'
                                  : 'border-transparent font-medium text-text hover:bg-surface hover:text-primary'
                              }`}
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-surface pt-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              aria-label={SITE_TEXT.whatsappAriaLabel}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-on-accent shadow-soft transition-all hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>{SITE_TEXT.whatsappCta}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
