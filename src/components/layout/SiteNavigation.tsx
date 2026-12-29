"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { primaryLinks } from "@/lib/navigation";

const MENU_ID = "primary-menu";

export function SiteNavigation() {
  const pathname = usePathname();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Remember the page the menu was opened on, so any navigation closes it,
  // including the browser's back and forward buttons.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const isOpen = openedOn === pathname;

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape" && isOpen) {
      setOpenedOn(null);
      buttonRef.current?.focus();
    }
  }

  return (
    <nav aria-label="Primary" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={() => setOpenedOn(isOpen ? null : pathname)}
        className="absolute right-0 top-0 flex h-11 cursor-pointer items-center gap-3 text-sm font-medium text-forest md:hidden"
      >
        Menu
        <span aria-hidden="true" className="relative block h-3 w-5">
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current ${isOpen ? "top-1.25 rotate-45" : "top-0.5"}`}
          />
          <span
            className={`absolute left-0 h-0.5 w-5 bg-current ${isOpen ? "top-1.25 -rotate-45" : "top-2"}`}
          />
        </span>
      </button>

      <ul
        id={MENU_ID}
        className={`${isOpen ? "block" : "hidden"} mt-6 border-t border-sage/40 pt-2 md:mt-0 md:flex md:gap-7 md:border-0 md:pt-0 lg:gap-10`}
      >
        {primaryLinks.map(({ href, label }) => {
          const isCurrentPage = pathname === href;
          const isActive =
            isCurrentPage || (href !== "/" && pathname.startsWith(`${href}/`));

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={isCurrentPage ? "page" : isActive || undefined}
                onClick={() => setOpenedOn(null)}
                className={`block py-3 font-medium underline-offset-8 hover:text-forest hover:underline md:text-sm ${
                  isActive
                    ? "text-forest underline decoration-2"
                    : "text-charcoal no-underline"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
