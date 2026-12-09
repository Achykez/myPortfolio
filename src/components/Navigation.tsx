"use client";

import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { SoundToggle } from "./SoundToggle";
import { FiMenu, FiX } from "react-icons/fi";
import { LogoIcon } from "@/assets";
import { useRouter } from "next/navigation";
import { useActiveSection } from "./sections/shared";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Stack", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

// Conditionally add admin link in development
const getNavLinks = () => {
  const links = [...navLinks];
  if (process.env.NODE_ENV === "development") {
    links.push({ name: "Admin", href: "/admin" });
  }
  return links;
};

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: var(--z-sticky-nav);
  background-color: var(--color-paper);
  border-bottom: var(--rule-hair) solid var(--color-rule);
`;

const Inner = styled.nav`
  max-width: var(--container);
  margin-inline: auto;
  padding: var(--space-sm) var(--gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
`;

const Home = styled.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-ink);
`;

const Links = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-lg);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { display: none; }
`;

const linkStyle = `
  position: relative;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-ink);
  text-decoration: none;
  padding-block: var(--space-xs);
  /* Rolling label: the text slides up and a copy slides in from below. */
  .roll { display: inline-grid; overflow: clip; }
  .roll > span { grid-area: 1 / 1; transition: transform var(--dur-long) var(--ease-out); }
  .roll > span + span { transform: translateY(110%); }
  &:hover .roll > span:first-child, &:focus-visible .roll > span:first-child { transform: translateY(-110%); }
  &:hover .roll > span + span, &:focus-visible .roll > span + span { transform: none; }
  &[aria-current='true'] .roll { box-shadow: inset 0 -2px 0 var(--color-accent); }
`;

const AnchorLink = styled.a`${linkStyle}`;
const RouteLink = styled(Link)`${linkStyle}`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: var(--rule-hair) solid var(--color-ink);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  font-size: 1.4rem;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { display: inline-flex; }
`;

const Right = styled.div`display: flex; align-items: center; gap: var(--space-sm);`;

const Panel = styled.div`
  display: none;
  /* An overlay under the bar, not part of the page flow: opening or closing it must never move the content,
     or in-page links land in the wrong place. */
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  max-height: calc(100dvh - 4.5rem);
  overflow-y: auto;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  border-top: var(--rule-hair) solid var(--color-rule);
  padding: var(--space-md) var(--gutter) var(--space-lg);
  background-color: var(--color-paper);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { display: grid; gap: var(--space-2xs); }
  a { font-size: var(--text-lg); padding-block: var(--space-sm); border-bottom: var(--rule-hair) solid var(--color-rule); }
`;

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const active = useActiveSection(navLinks.map((l) => l.href.slice(1)));

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    router.push("/");
  };

  // Escape closes the menu.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    // Only prevent default for hash links (same page navigation)
    if (href.startsWith("#")) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setMobileMenuOpen(false);
  };

  const links = getNavLinks();
  const roll = (name: string) => (
    <span className="roll"><span>{name}</span><span aria-hidden>{name}</span></span>
  );
  const renderLink = (link: { name: string; href: string }) =>
    link.href.startsWith("/") ? (
      <RouteLink key={link.href} href={link.href} onClick={(e) => handleLinkClick(e, link.href)}>
        {roll(link.name)}
      </RouteLink>
    ) : (
      <AnchorLink key={link.href} href={link.href} aria-current={active === link.href.slice(1) ? 'true' : undefined} onClick={(e) => handleLinkClick(e, link.href)}>
        {roll(link.name)}
      </AnchorLink>
    );

  return (
    <Bar>
      <Inner aria-label="Primary">
        <Home type="button" onClick={handleHomeClick} aria-label="Achike Chude, home">
          <LogoIcon width={48} height={48} weight={6} />
        </Home>
        <Links>
          {links.map(renderLink)}
          <SoundToggle />
          <ThemeToggle />
        </Links>
        <Right>
          <span className="mobile-only"><SoundToggle /></span>
          <span className="mobile-only"><ThemeToggle /></span>
          <MenuButton
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <FiX aria-hidden /> : <FiMenu aria-hidden />}
          </MenuButton>
        </Right>
      </Inner>
      {mobileMenuOpen && <Panel>{links.map(renderLink)}</Panel>}
    </Bar>
  );
}
