import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Menu, Pause, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import "./components.css";

const scrollBehavior = () =>
  matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/* Actions */

export const Button = ({ variant = "primary", size = "md", href, className, ...props }) => {
  const classes = cn("ds-button", `ds-button--${variant}`, `ds-button--${size}`, className);
  return href ? <a href={href} className={classes} {...props} /> : <button type="button" className={classes} {...props} />;
};

export const TextLink = ({ children, className, ...props }) => (
  <a className={cn("ds-link", className)} {...props}>
    {children}
    <ChevronRight aria-hidden />
  </a>
);

export const IconButton = ({ icon, label, className, ...props }) => {
  const Icon = icon;
  return (
    <button type="button" aria-label={label} className={cn("ds-icon-button", className)} {...props}>
      <Icon aria-hidden />
    </button>
  );
};

/* Navigation */

/** items: [{ label, href, flyout?: [{ title, links: [{ label, href }] }] }]. */
export const GlobalNav = ({ brand, brandHref = "#", items }) => {
  const [open, setOpen] = useState(null); // index of the open flyout, or "menu" on small screens
  const close = () => setOpen(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      // Hand focus back to the control that opened the panel before the panel hides.
      const trigger = open === "menu" ? toggleRef.current : document.activeElement.closest("li")?.querySelector("[aria-expanded]");
      trigger?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav
        className="ds-globalnav"
        aria-label="Global"
        data-open={open !== null}
        onPointerLeave={(e) => e.pointerType === "mouse" && open !== "menu" && close()}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && close()}
      >
        <div className="ds-globalnav__inner">
          <a className="ds-globalnav__link ds-globalnav__brand" href={brandHref}>{brand}</a>
          <ul className="ds-globalnav__list">
            {items.map((item, i) => (
              <li
                key={item.label}
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(item.flyout ? i : null)}
              >
                {item.flyout ? (
                  <button className="ds-globalnav__link" aria-expanded={open === i} onClick={() => setOpen(i)}>
                    {item.label}
                  </button>
                ) : (
                  <a className="ds-globalnav__link" href={item.href}>{item.label}</a>
                )}
                {item.flyout && (
                  <div className="ds-flyout" data-open={open === i}>
                    <div className="ds-flyout__clip">
                      <div className="ds-flyout__inner">
                        {item.flyout.map((group, g) => (
                          <div key={group.title}>
                            <p className="ds-flyout__title">{group.title}</p>
                            {group.links.map((link) => (
                              <a
                                key={link.label}
                                href={link.href}
                                onClick={close}
                                className={cn("ds-flyout__link", g === 0 && "ds-flyout__link--lg")}
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <button
            ref={toggleRef}
            className="ds-globalnav__toggle"
            aria-label={open === "menu" ? "Close menu" : "Open menu"}
            aria-expanded={open === "menu"}
            onClick={() => setOpen(open === "menu" ? null : "menu")}
          >
            {open === "menu" ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
        <div className="ds-flyout" data-open={open === "menu"}>
          <div className="ds-flyout__clip">
            <div className="ds-flyout__inner">
              {items.map((item) => (
                <div key={item.label}>
                  {item.flyout ? (
                    <>
                      <p className="ds-flyout__title">{item.label}</p>
                      {item.flyout.flatMap((g) => g.links).map((link) => (
                        <a key={link.label} href={link.href} onClick={close} className="ds-flyout__link">{link.label}</a>
                      ))}
                    </>
                  ) : (
                    <a href={item.href} onClick={close} className="ds-flyout__link ds-flyout__link--lg">{item.label}</a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <div className="ds-curtain" aria-hidden onClick={close} />
    </>
  );
};

export const LocalNav = ({ title, href = "#", items, action }) => (
  <nav className="ds-localnav" aria-label={title}>
    <div className="ds-localnav__inner">
      <a className="ds-localnav__title" href={href}>{title}</a>
      <ul className="ds-localnav__list">
        {items.map((item) => (
          <li key={item.label}><a className="ds-localnav__link" href={item.href}>{item.label}</a></li>
        ))}
      </ul>
      {action}
    </div>
  </nav>
);

export const ChapterNav = ({ label, items }) => (
  <nav className="ds-chapternav" aria-label={label}>
    <ul>
      {items.map(({ icon, ...item }) => {
        const Icon = icon;
        return <li key={item.label}><a href={item.href}><Icon aria-hidden />{item.label}</a></li>;
      })}
    </ul>
  </nav>
);

export const Ribbon = ({ children }) => <p className="ds-ribbon">{children}</p>;

/* Tiles and sections */

export const Tile = ({ hero, as = "h2", theme, headline, subhead, actions, children, className }) => {
  const Heading = as;
  return (
    <section className={cn("ds-tile", hero && "ds-tile--hero", className)} data-theme={theme}>
      <div className="ds-tile__copy">
        <Heading className={hero ? "ds-t-hero" : "ds-t-tile"}>{headline}</Heading>
        <p className={hero ? "ds-t-hero-sub" : "ds-t-lead"}>{subhead}</p>
        {actions && <div className="ds-actions">{actions}</div>}
      </div>
      <div className="ds-tile__media">{children}</div>
    </section>
  );
};

/** `second` continues the title in grey, as on the Store. */
export const SectionHeader = ({ title, second, action }) => (
  <header className="ds-section-header">
    <h2 className={second ? "ds-t-title" : "ds-t-section"}>
      {title} {second && <span className="ds-section-header__second">{second}</span>}
    </h2>
    {action}
  </header>
);

/* Cards and galleries */

export const Badge = ({ children }) => <span className="ds-badge">{children}</span>;

const CardIndicator = () => (
  <span className="ds-icon-button ds-card__indicator" aria-hidden><ChevronRight /></span>
);

export const FeatureCard = ({ href, eyebrow, title, body, color, theme, children }) => (
  <a className="ds-card ds-card--feature" href={href} data-theme={theme} style={color && { "--card-color": color }}>
    <div className="ds-card__copy">
      {eyebrow && <p className="ds-t-label">{eyebrow}</p>}
      <h3 className="ds-t-title">{title}</h3>
      {body && <p className="ds-t-caption">{body}</p>}
    </div>
    <div className="ds-card__media">{children}</div>
    <CardIndicator />
  </a>
);

/** finishes: [{ name, color }] */
export const ProductCard = ({ href, badge, name, detail, finishes, children }) => (
  <a className="ds-card ds-card--product" href={href}>
    <div className="ds-card__media">{children}</div>
    {finishes && (
      <ul className="ds-finishes" aria-label="Finishes">
        {finishes.map((f) => (
          <li key={f.name} style={{ "--c": f.color }}><span className="ds-hidden">{f.name}</span></li>
        ))}
      </ul>
    )}
    {badge && <Badge>{badge}</Badge>}
    <h3 className="ds-t-label">{name}</h3>
    <p className="ds-card__detail ds-t-caption">{detail}</p>
    <CardIndicator />
  </a>
);

export const Shelf = ({ label, children }) => {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    const update = () =>
      setEdge({ start: el.scrollLeft < 2, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 2 });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => { resize.disconnect(); el.removeEventListener("scroll", update); };
  }, []);

  const page = (dir) =>
    track.current.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: scrollBehavior() });

  return (
    <div className="ds-shelf" role="group" aria-label={label}>
      <div className="ds-shelf__track" ref={track}>{children}</div>
      <div className="ds-shelf__paddles">
        <IconButton icon={ChevronLeft} label={`Previous, ${label}`} disabled={edge.start} onClick={() => page(-1)} />
        <IconButton icon={ChevronRight} label={`Next, ${label}`} disabled={edge.end} onClick={() => page(1)} />
      </div>
    </div>
  );
};

/** slides: [{ label, content }]. Starts paused; pass autoPlay to match apple.com. */
export const MediaGallery = ({ label, slides, autoPlay = false, dwell = 5000 }) => {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(
    () => autoPlay && !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const centre = (el) => el.offsetLeft + el.offsetWidth / 2;
  const go = (i) => {
    const el = track.current;
    el.scrollTo({ left: centre(el.children[i]) - el.clientWidth / 2, behavior: scrollBehavior() });
  };
  const onScroll = () => {
    const el = track.current;
    const mid = el.scrollLeft + el.clientWidth / 2;
    const distance = [...el.children].map((child) => Math.abs(centre(child) - mid));
    setCurrent(distance.indexOf(Math.min(...distance)));
  };

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => go((current + 1) % slides.length), dwell);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `go` only reads a ref
  }, [playing, current, dwell, slides.length]);

  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="ds-gallery__track" ref={track} onScroll={onScroll} tabIndex={0} role="group" aria-label={`${label} slides`}>
        {slides.map((slide) => <div className="ds-gallery__slide" key={slide.label}>{slide.content}</div>)}
      </div>
      <div className="ds-dotnav" data-playing={playing} style={{ "--ds-dwell": `${dwell}ms` }}>
        <ul>
          {slides.map((slide, i) => (
            <li key={slide.label}>
              <button type="button" className="ds-dotnav__dot" aria-label={slide.label} aria-current={i === current || undefined} onClick={() => go(i)}>
                <span />
              </button>
            </li>
          ))}
        </ul>
        <IconButton icon={playing ? Pause : Play} label={playing ? "Pause" : "Play"} onClick={() => setPlaying(!playing)} />
      </div>
    </div>
  );
};

/* Disclosure */

/** tabs: [{ label, content }] */
export const Tabs = ({ label, tabs }) => {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const onKeyDown = (e) => {
    const last = tabs.length - 1;
    const next = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setSelected(next);
    e.currentTarget.children[next].focus();
  };
  return (
    <div>
      <div className="ds-tabs__list" role="tablist" aria-label={label} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-controls={`${id}-p${i}`}
            aria-selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            className="ds-tabs__tab"
            onClick={() => setSelected(i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div key={tab.label} role="tabpanel" id={`${id}-p${i}`} aria-labelledby={`${id}-t${i}`} hidden={i !== selected} tabIndex={0} className="ds-tabs__panel">
          {tab.content}
        </div>
      ))}
    </div>
  );
};

/** items: [{ title, content }]. One open at a time, through the native `name` attribute. */
export const Accordion = ({ items }) => {
  const name = useId();
  return (
    <div className="ds-accordion">
      {items.map((item, i) => (
        <details key={item.title} name={name} open={i === 0}>
          <summary>{item.title}<ChevronDown aria-hidden /></summary>
          <div className="ds-accordion__body">{item.content}</div>
        </details>
      ))}
    </div>
  );
};

export const Dialog = ({ open, onClose, title, children }) => {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="ds-dialog"
      aria-labelledby={id}
      onClose={onClose}
      onClick={(e) => {
        // Padding belongs to the dialog element too, so test the pointer against its box.
        const box = e.currentTarget.getBoundingClientRect();
        const outside = e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom;
        if (e.target === e.currentTarget && outside) onClose();
      }}
    >
      <IconButton icon={X} label="Close" className="ds-dialog__close" onClick={onClose} />
      <h2 id={id} className="ds-t-tile">{title}</h2>
      {children}
    </dialog>
  );
};

/* Forms */

/** options: [{ value, label, color }] */
export const ColorPicker = ({ legend, options, value, onChange }) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="ds-legend">{legend} – {options.find((o) => o.value === value)?.label}</legend>
      <div className="ds-colors">
        {options.map((o) => (
          <label key={o.value}>
            <input className="ds-hidden" type="radio" name={name} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span style={{ "--c": o.color }} />
            <span className="ds-hidden">{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
};

/** options: [{ value, title, body, side, disabled }] */
export const OptionGroup = ({ legend, options, value, onChange }) => {
  const name = useId();
  return (
    <fieldset>
      <legend className="ds-legend">{legend}</legend>
      <div className="ds-options">
        {options.map((o) => (
          <label className="ds-option" key={o.value}>
            <input className="ds-hidden" type="radio" name={name} disabled={o.disabled} checked={o.value === value} onChange={() => onChange(o.value)} />
            <span>
              <span className="ds-t-label">{o.title}</span>
              {o.body && <><br /><span className="ds-t-fine">{o.body}</span></>}
            </span>
            {o.side && <span className="ds-option__side">{o.side}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
};

/** Pass as="textarea" for longer answers. */
export const TextField = ({ as = "input", label, error, ...props }) => {
  const Control = as;
  const id = useId();
  return (
    <div className="ds-field">
      {/* The blank placeholder drives :placeholder-shown, which floats the label. */}
      <Control id={id} placeholder=" " aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} {...props} />
      <label className="ds-field__label" htmlFor={id}>{label}</label>
      {error && <span className="ds-field__error" id={`${id}-e`}>{error}</span>}
    </div>
  );
};

export const SelectField = ({ label, children, ...props }) => {
  const id = useId();
  return (
    <div className="ds-field">
      <select id={id} {...props}>{children}</select>
      <label className="ds-field__label" htmlFor={id}>{label}</label>
      <ChevronDown aria-hidden />
    </div>
  );
};

/* Footer */

/** columns: [{ title, links: [{ label, href }] }] */
export const Footer = ({ footnotes, columns, legal }) => (
  <footer className="ds-footer">
    <div className="ds-footer__inner">
      {footnotes && (
        <ol className="ds-footnotes">{footnotes.map((note) => <li key={note}>{note}</li>)}</ol>
      )}
      <div className="ds-footer__columns">
        {columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            <ul>{column.links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="ds-footer__legal">{legal}</p>
    </div>
  </footer>
);
