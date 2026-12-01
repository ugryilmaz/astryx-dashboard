"use client";

import { useEffect, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import {
  SideNav,
  SideNavHeading,
  SideNavItem,
  SideNavSection,
} from "@astryxdesign/core/SideNav";
import { AstryxMarkIcon, HomeIcon, SearchIcon } from "./Icon";

const sections = [
  {
    title: "Çalışma Alanı",
    items: [
      { label: "Kontrol Paneli", href: "/", icon: HomeIcon, badge: undefined },
    ],
  },
] as const;

export function Sidebar() {
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const normalizedQuery = query.trim().toLowerCase();
  const visibleSections = sections
    .map((section) => ({
      ...section,
      items: section.items.filter((item) =>
        item.label.toLowerCase().includes(normalizedQuery),
      ),
    }))
    .filter((section) => section.items.length > 0);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }

      if (
        event.key === "Escape" &&
        document.activeElement === searchInputRef.current
      ) {
        setQuery("");
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const searchContent = (
    <label className="app-sidebar-search">
      <SearchIcon aria-hidden="true" />
      <input
        ref={searchInputRef}
        aria-label="Gezinmede ara"
        placeholder="Gezinmede ara"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <kbd>⌘ K</kbd>
    </label>
  );

  return (
    <SideNav
      className="app-sidebar"
      header={
        <div className="app-sidebar-header">
          <SideNavHeading
            icon={
              <span className="app-sidebar-mark">
                <AstryxMarkIcon aria-hidden="true" />
              </span>
            }
            superheading="ASTRYX"
            heading="Çalışma Alanı"
            subheading="Ekip alanı"
            headingHref="/"
          />
        </div>
      }
      topContent={searchContent}
    >
      {visibleSections.length > 0 ? (
        visibleSections.map((section) => (
          <SideNavSection key={section.title} title={section.title}>
            {section.items.map((item) => (
              <SideNavItem
                key={item.label}
                label={item.label}
                href={item.href}
                icon={item.icon}
                isSelected={pathname === item.href}
              />
            ))}
          </SideNavSection>
        ))
      ) : (
        <p className="app-sidebar-empty">Bölüm bulunamadı</p>
      )}
    </SideNav>
  );
}
