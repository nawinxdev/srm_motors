"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import Link from "next/link";
import { gsap } from "gsap";
import "./StaggeredMenu.css";

export interface StaggeredMenuItem {
  label: string;
  ariaLabel?: string;
  link: string;
}

export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}

export interface StaggeredMenuProps {
  position?: "left" | "right";
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  brandSlot?: ReactNode;
  headerRightSlot?: ReactNode;
  menuDangleSlot?: ReactNode;
  panelBg?: string;
  panelFg?: string;
  accentColor?: string;
  isFixed?: boolean;
  closeOnClickAway?: boolean;
}

export const StaggeredMenu = ({
  position = "right",
  colors = ["#0f172a", "#0033ff"],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  brandSlot,
  headerRightSlot,
  menuDangleSlot,
  panelBg = "#101217",
  panelFg = "#f4f7fc",
  accentColor = "#60a5fa",
  isFixed = true,
  closeOnClickAway = true,
}: StaggeredMenuProps) => {
  const [open, setOpen] = useState(false);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const plusHRef = useRef<HTMLSpanElement>(null);
  const plusVRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const textInnerRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  // One-time initial offscreen setup (ONLY depends on `position`, never resets on theme toggle!)
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;
      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      const preLayers = preContainer
        ? Array.from(preContainer.querySelectorAll(".sm-prelayer"))
        : [];
      const offscreen = position === "left" ? -100 : 100;

      gsap.set([panel, ...preLayers], { xPercent: offscreen });
      gsap.set(panel, { autoAlpha: 0 });
      if (preContainer) gsap.set(preContainer, { autoAlpha: 0 });
      if (backdropRef.current) gsap.set(backdropRef.current, { autoAlpha: 0 });

      gsap.set(plusH, { transformOrigin: "50% 50%", rotate: 0 });
      gsap.set(plusV, { transformOrigin: "50% 50%", rotate: 90 });
      gsap.set(icon, { transformOrigin: "50% 50%", rotate: 0 });
      gsap.set(textInner, { yPercent: 0 });
    });
    return () => ctx.revert();
  }, [position]);

  const animateMenu = useCallback(
    (opening: boolean) => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const backdrop = backdropRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;
      if (!panel) return;

      // Always interrupt any in-flight timeline cleanly so state never gets stuck
      activeTlRef.current?.kill();

      const preLayers = preContainer
        ? Array.from(preContainer.querySelectorAll(".sm-prelayer"))
        : [];
      const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel"));
      const numEls = Array.from(panel.querySelectorAll(".sm-panel-num"));
      const socialTitle = panel.querySelector(".sm-socials-title");
      const socialLinks = Array.from(panel.querySelectorAll(".sm-socials-link"));
      const offscreen = position === "left" ? -100 : 100;

      const tl = gsap.timeline();
      activeTlRef.current = tl;

      if (opening) {
        gsap.set(panel, { autoAlpha: 1 });
        if (preContainer) gsap.set(preContainer, { autoAlpha: 1 });
        if (itemEls.length) gsap.set(itemEls, { yPercent: 120, rotate: 6 });
        if (numEls.length) gsap.set(numEls, { opacity: 0 });
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 18, opacity: 0 });

        if (backdrop) {
          tl.to(backdrop, { autoAlpha: 1, duration: 0.35, ease: "power2.out" }, 0);
        }

        // Staggered Yamaha Blue underlay curtains
        preLayers.forEach((layer, i) => {
          tl.to(
            layer,
            { xPercent: 0, duration: 0.48, ease: "power4.out" },
            i * 0.065
          );
        });

        const panelStart = preLayers.length * 0.065 + 0.05;
        tl.to(
          panel,
          { xPercent: 0, duration: 0.58, ease: "power4.out" },
          panelStart
        );

        // Toggle icon spin + crisp Menu -> Close slide
        if (icon) {
          tl.to(icon, { rotate: 135, duration: 0.5, ease: "power3.out" }, 0);
        }
        if (textInner) {
          tl.to(textInner, { yPercent: -50, duration: 0.4, ease: "power3.out" }, 0);
        }

        // Staggered item labels & numbers
        if (itemEls.length) {
          tl.to(
            itemEls,
            {
              yPercent: 0,
              rotate: 0,
              duration: 0.72,
              ease: "power4.out",
              stagger: 0.06,
            },
            panelStart + 0.12
          );
        }
        if (numEls.length) {
          tl.to(
            numEls,
            { opacity: 1, duration: 0.45, ease: "power2.out", stagger: 0.06 },
            panelStart + 0.2
          );
        }

        if (socialTitle) {
          tl.to(
            socialTitle,
            { opacity: 1, duration: 0.4, ease: "power2.out" },
            panelStart + 0.3
          );
        }
        if (socialLinks.length) {
          tl.to(
            socialLinks,
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              ease: "power3.out",
              stagger: 0.06,
            },
            panelStart + 0.34
          );
        }
      } else {
        if (icon) {
          tl.to(icon, { rotate: 0, duration: 0.35, ease: "power3.inOut" }, 0);
        }
        if (textInner) {
          tl.to(textInner, { yPercent: 0, duration: 0.35, ease: "power3.inOut" }, 0);
        }
        if (backdrop) {
          tl.to(backdrop, { autoAlpha: 0, duration: 0.28, ease: "power2.in" }, 0);
        }

        // Slide panel + curtains back out in reverse stagger
        tl.to(panel, { xPercent: offscreen, duration: 0.34, ease: "power3.in" }, 0);
        preLayers
          .slice()
          .reverse()
          .forEach((layer, i) => {
            tl.to(
              layer,
              { xPercent: offscreen, duration: 0.34, ease: "power3.in" },
              0.04 + i * 0.04
            );
          });

        tl.set(panel, { autoAlpha: 0 });
        if (preContainer) tl.set(preContainer, { autoAlpha: 0 });
      }
    },
    [position]
  );

  const toggleMenu = useCallback(() => {
    const next = !openRef.current;
    openRef.current = next;
    setOpen(next);
    animateMenu(next);
  }, [animateMenu]);

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    openRef.current = false;
    setOpen(false);
    animateMenu(false);
  }, [animateMenu]);

  useEffect(() => {
    if (!closeOnClickAway || !open) return;

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeOnClickAway, open, closeMenu]);

  const preLayerColors = colors.length ? colors.slice(0, 2) : ["#0f172a", "#0033ff"];

  return (
    <div
      className={
        (className ? `${className} ` : "") +
        "staggered-menu-wrapper" +
        (isFixed ? " fixed-wrapper" : "")
      }
      style={
        {
          "--sm-accent": accentColor,
          "--sm-panel-bg": panelBg,
          "--sm-panel-fg": panelFg,
        } as CSSProperties
      }
      data-position={position}
      data-open={open || undefined}
    >
      {/* Click-away dim backdrop */}
      <div
        ref={backdropRef}
        className="sm-backdrop"
        onClick={closeOnClickAway ? closeMenu : undefined}
        aria-hidden="true"
      />

      {/* Staggered underlay curtains */}
      <div ref={preLayersRef} className="sm-prelayers" aria-hidden="true">
        {preLayerColors.map((c, i) => (
          <div key={i} className="sm-prelayer" style={{ background: c }} />
        ))}
      </div>

      {/* Fixed Header */}
      <header
        className="staggered-menu-header"
        aria-label="Main navigation header"
      >
        <div>{brandSlot}</div>

        <div className="sm-header-actions">
          {headerRightSlot}
          <div className="relative inline-flex flex-col items-end">
            <button
              ref={toggleBtnRef}
              className="sm-toggle"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span className="sm-toggle-textWrap" aria-hidden="true">
                <span ref={textInnerRef} className="sm-toggle-textInner">
                  <span className="sm-toggle-line">Menu</span>
                  <span className="sm-toggle-line">Close</span>
                </span>
              </span>
              <span ref={iconRef} className="sm-icon" aria-hidden="true">
                <span ref={plusHRef} className="sm-icon-line" />
                <span ref={plusVRef} className="sm-icon-line" />
              </span>
            </button>
            {menuDangleSlot && !open ? (
              <div className="pointer-events-auto absolute top-full right-0.5 pt-0.5">
                {menuDangleSlot}
              </div>
            ) : null}
          </div>
        </div>
      </header>

      {/* Theme-Matched Slide-In Panel */}
      <aside
        id="staggered-menu-panel"
        ref={panelRef}
        className="staggered-menu-panel"
        aria-hidden={!open}
      >
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list">
            {items.map((it, idx) => (
              <li className="sm-panel-itemWrap" key={it.label + idx}>
                <Link
                  className="sm-panel-item"
                  href={it.link}
                  aria-label={it.ariaLabel || it.label}
                  onClick={closeMenu}
                >
                  <span className="sm-panel-itemLabel">{it.label}</span>
                  {displayItemNumbering && (
                    <span className="sm-panel-num">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {displaySocials && socialItems.length > 0 && (
            <div className="sm-socials" aria-label="Social links">
              <h3 className="sm-socials-title">Connect</h3>
              <ul className="sm-socials-list" role="list">
                {socialItems.map((s, i) => (
                  <li key={s.label + i}>
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sm-socials-link"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};

export default StaggeredMenu;
