import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import { AppWindow, ArrowRight, LayoutGrid, Palette, Plus, RectangleHorizontal, Spline, SquareRoundCorner, TextCursorInput, Type } from "lucide-react";
import * as DS from "./index";
import "./showcase.css";

const token = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

const FINISHES = [
  { value: "blue", label: "Blue", color: "#0071e3", ink: "#fff" },
  { value: "silver", label: "Silver", color: "#e8e8ed", ink: "#1d1d1f" },
  { value: "graphite", label: "Graphite", color: "#2a2a2d", ink: "#fff" },
];

const Hero = () => {
  const [finish, setFinish] = useState("blue");
  const { color, ink } = FINISHES.find((f) => f.value === finish);
  return (
    <DS.Tile
      hero
      as="h1"
      headline="Button"
      subhead="Round ends. One blue. Made to be pressed."
      actions={<><DS.Button size="lg" href="#components">See components</DS.Button><DS.Button size="lg" variant="secondary" href="#color">Browse tokens</DS.Button></>}
    >
      <div className="device">
        <button type="button" className="device__button" style={{ "--body": color, "--ink": ink }}>Press me</button>
        <DS.ColorPicker legend="Finish" options={FINISHES} value={finish} onChange={setFinish} />
      </div>
    </DS.Tile>
  );
};

const COLORS = {
  Action: ["blue", "blue-hover", "blue-active", "link", "neutral"],
  Text: ["text", "text-strong", "text-secondary", "warm", "error", "success"],
  Surface: ["fill", "fill-secondary", "fill-tertiary", "fill-control", "border", "border-control"],
  Campaign: ["rose", "sky", "lilac", "mint", "butter"],
};

const Swatch = ({ name }) => {
  const [copied, setCopied] = useState(false);
  const variable = `--ds-${name}`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`var(${variable})`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch { /* Clipboard blocked: the name stays visible to copy by hand. */ }
  };
  return (
    <button type="button" className="swatch" onClick={copy}>
      <i style={{ "--c": `var(${variable})` }} />
      <span className="ds-t-label" aria-live="polite">{copied ? "Copied" : name}</span>
      <span className="ds-t-caption grey">{token(variable)}</span>
    </button>
  );
};

const TYPES = [
  ["page", "Page header"], ["hero", "Hero headline"], ["section", "Section header"], ["tile", "Tile headline"],
  ["hero-sub", "Hero subhead"], ["title", "Card title"], ["title-sm", "Small card title"], ["lead", "Tile subhead"],
  ["label", "Label and product name"], ["body", "Body text, where the reading happens"],
  ["caption", "Captions, prices and chapter labels"], ["fine", "Footnotes and navigation"],
];
const describeType = (name) => {
  const [, weight, rem, lead] = token(`--ds-type-${name}`).match(/^(\d+) ([\d.]+)rem\/([\d.]+)/);
  return `${rem * 16} over ${Math.round(rem * 16 * lead)} px, weight ${weight}`;
};

const MOTIONS = [
  ["Controls", "Color changes on press and hover", "--ds-fast", "linear"],
  ["Cards and panels", "Anything that moves or scales", "--ds-base", "var(--ds-ease)"],
  ["Navigation", "The global nav opening its flyout", "--ds-nav", "var(--ds-ease-nav)"],
  ["Galleries", "A slide travelling across the page", "--ds-slide", "var(--ds-ease)"],
];
const Runner = ({ name, use, duration, ease }) => {
  const [on, setOn] = useState(false);
  return (
    <button type="button" className="runner" onClick={() => setOn(!on)} data-on={on}>
      <span className="ds-t-label">{name}</span> <span className="grey">{use}, {token(duration)}</span>
      <span className="runner__lane"><span className="runner__track"><i style={{ transition: `transform var(${duration}) ${ease}` }} /></span></span>
    </button>
  );
};
const Curve = ({ stroke }) => (
  <svg className="art-motion" style={{ stroke }} viewBox="0 0 100 100" aria-hidden>
    <path vectorEffect="non-scaling-stroke" d="M0 100 C0 100 50 0 100 0" />
  </svg>
);

const Spec = ({ name, use, code, children }) => (
  <article className="spec">
    <div className="spec__head doc-wrap">
      <div><h3 className="ds-t-title-sm">{name}</h3><p className="grey">{use}</p></div>
      <pre className="spec__code" tabIndex={0}>{code}</pre>
    </div>
    {children}
  </article>
);

const Section = ({ id, title, grey, children }) => (
  <section id={id} className={`doc-section ${grey ? "doc-section--grey" : ""}`}>
    <div className="doc-wrap"><DS.SectionHeader title={title} />{children}</div>
  </section>
);

const link = (label, href) => ({ label, href });
const FOUNDATIONS = [link("Color", "#color"), link("Type", "#type"), link("Layout", "#layout"), link("Corners", "#corners"), link("Motion", "#motion")];
const COMPONENTS = [link("Actions", "#components"), link("Navigation", "#navigation"), link("Tiles", "#tiles"), link("Cards", "#cards"), link("Forms", "#forms"), link("Disclosure", "#disclosure")];
const NAV = [
  { label: "Foundations", flyout: [
    { title: "Explore foundations", links: FOUNDATIONS },
    { title: "Quick links", links: [link("Breakpoints", "#layout"), link("Campaign colors", "#color")] },
  ] },
  ...COMPONENTS,
];

const SLIDES = [["80", "Page header", "rose"], ["56", "Hero headline", "sky"], ["28", "Card title", "lilac"], ["17", "Body text", "mint"], ["12", "Footnote", "butter"]]
  .map(([size, label, color]) => ({
    label: `${size} pixels, ${label}`,
    content: <div className="numeral" style={{ "--c": `var(--ds-${color})` }}><p className="ds-t-title">{label}</p><b>{size}</b></div>,
  }));

const SIZES = [
  { value: "sm", title: "Reduced", body: "12 px text, 26 px tall", side: "Media galleries" },
  { value: "md", title: "Standard", body: "14 px text, 36 px tall", side: "Half-width tiles" },
  { value: "lg", title: "Elevated", body: "17 px text, 44 px tall", side: "Hero tiles" },
];

const ChoiceDemo = () => {
  const [size, setSize] = useState("lg");
  const [finish, setFinish] = useState("blue");
  return (
    <div className="narrow stack" style={{ gap: 40 }}>
      <DS.ColorPicker legend="Finish" options={FINISHES} value={finish} onChange={setFinish} />
      <DS.OptionGroup legend="Which size is right for you?" options={SIZES} value={size} onChange={setSize} />
      <div><DS.Button size={size} variant={{ blue: "primary", silver: "secondary", graphite: "neutral" }[finish]}>Your button</DS.Button></div>
    </div>
  );
};

const FieldDemo = () => {
  const [email, setEmail] = useState("");
  const [checked, setChecked] = useState(false);
  const invalid = checked && !/^\S+@\S+\.\S+$/.test(email);
  return (
    <form className="narrow stack" noValidate onSubmit={(e) => { e.preventDefault(); setChecked(true); }}>
      <DS.TextField label="Email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={invalid && "Enter an email like name@example.com."} />
      <DS.SelectField label="Country" defaultValue="Indonesia"><option>Indonesia</option><option>Japan</option><option>United States</option></DS.SelectField>
      <div className="ds-actions">
        <DS.Button size="lg" type="submit">Check email</DS.Button>
        <span role="status" style={{ color: "var(--ds-success)" }}>{checked && !invalid && "That email works."}</span>
      </div>
    </form>
  );
};

const DialogDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <DS.Button size="lg" onClick={() => setOpen(true)}>Open dialog</DS.Button>
      <DS.Dialog open={open} onClose={() => setOpen(false)} title="Nothing else is competing.">
        <p className="ds-t-lead grey" style={{ marginTop: 20 }}>The page behind is blurred and out of reach until this closes.</p>
      </DS.Dialog>
    </>
  );
};

const App = () => (
  <>
    <DS.GlobalNav brand="Design System" items={NAV} />
    <DS.Ribbon>Measured from apple.com on December 11, 2026. An independent study, not affiliated with Apple.</DS.Ribbon>
    <DS.LocalNav title="Button" items={FOUNDATIONS} action={<DS.Button size="sm" href="#components">Components</DS.Button>} />

    <main>
      <div className="ds-tiles">
        <Hero />
        <div className="ds-tiles ds-tiles--2">
          <DS.Tile headline="Type" subhead="Two weights do nearly all the work." actions={<DS.Button href="#type">Learn more</DS.Button>}>
            <span className="art-type" aria-hidden>Aa</span>
          </DS.Tile>
          <DS.Tile theme="dark" headline="Color" subhead="Six quiet grays, and the blue that asks." actions={<><DS.Button href="#color">Learn more</DS.Button><DS.Button variant="secondary" href="#color">Copy a value</DS.Button></>}>
            <span className="art-color" aria-hidden>{["#1d1d1f", "#333336", "#6e6e73", "#0071e3", "#86868b", "#d2d2d7", "#f5f5f7"].map((c) => <i key={c} style={{ "--c": c }} />)}</span>
          </DS.Tile>
          <DS.Tile headline="Corners" subhead="28 pixels on every card." actions={<DS.Button href="#corners">Learn more</DS.Button>}>
            <span className="art-corner" aria-hidden />
          </DS.Tile>
          <DS.Tile headline="Motion" subhead="Fast to start. Soft to land." actions={<DS.Button href="#motion">Learn more</DS.Button>}>
            <Curve />
          </DS.Tile>
        </div>
      </div>

      <div className="doc-wrap doc-chapters">
        <h2 className="ds-t-page">Foundations</h2>
        <DS.ChapterNav label="Chapters" items={[
          { ...link("Color", "#color"), icon: Palette }, { ...link("Type", "#type"), icon: Type }, { ...link("Layout", "#layout"), icon: LayoutGrid },
          { ...link("Corners", "#corners"), icon: SquareRoundCorner }, { ...link("Motion", "#motion"), icon: Spline },
          { ...link("Buttons", "#components"), icon: RectangleHorizontal }, { ...link("Forms", "#forms"), icon: TextCursorInput }, { ...link("Dialogs", "#disclosure"), icon: AppWindow },
        ]} />
      </div>

      <Section id="color" title="Color that points.">
        {Object.entries(COLORS).map(([group, names]) => (
          <div key={group}>
            <h3 className="ds-t-title-sm doc-h3">{group}</h3>
            <div className="swatches">{names.map((n) => <Swatch key={n} name={n} />)}</div>
          </div>
        ))}
        <p className="ds-t-caption grey" style={{ marginTop: 32 }}>Select a color to copy its variable. Campaign colors change with the season, so keep them to card backgrounds.</p>
      </Section>

      <Section id="type" title="Type that steps aside." grey>
        <ul className="rows">
          {TYPES.map(([name, use]) => <li key={name}><span className={`ds-t-${name}`}>{use}</span><span className="ds-t-caption grey">.ds-t-{name}<br />{describeType(name)}</span></li>)}
        </ul>
      </Section>

      <Section id="layout" title="Layout, edge to edge.">
        <ul className="rows rows--near">
          {[[12, "between full-bleed tiles"], [13, "between gallery slides"], [20, "between cards"], [28, "inside a card"], [48, "below a section header"], [52, "above a tile headline"]].map(([px, use]) => (
            <li key={px}><span className="bar" style={{ width: px }} /><span className="ds-t-caption">{px} px <span className="grey">{use}</span></span></li>
          ))}
        </ul>
        <h3 className="ds-t-title-sm doc-h3">Breakpoints</h3>
        <ul className="rows rows--near">
          {[["Large, 1069 px and up", "Hero 692 px tall, two tiles across at 580 px"], ["Medium, 735 to 1068 px", "Hero 650 px tall, two tiles across at 490 px"], ["Small, up to 734 px", "Every tile full width at 500 px"], ["Navigation, 833 px and down", "The nav links collapse into a menu"]].map(([name, use]) => (
            <li key={name}><span className="ds-t-label">{name}</span><span className="ds-t-caption grey">{use}</span></li>
          ))}
        </ul>
      </Section>

      <Section id="corners" title="Corners and depth." grey>
        <div className="shapes">
          {[["Tile", "0, full-bleed", 0], ["Control", "12 px", 12], ["Card", "28 px with a soft shadow", 28, "var(--ds-shadow-card)"], ["Pill", "980 px, for anything you press", 980]].map(([name, note, radius, shadow]) => (
            <div key={name}><i style={{ borderRadius: radius, boxShadow: shadow }} /><p className="ds-t-label">{name}</p><p className="ds-t-caption grey">{note}</p></div>
          ))}
        </div>
      </Section>

      <Section id="motion" title="Motion that answers.">
        <p className="grey" style={{ marginBottom: 32 }}>Select a lane to run it.</p>
        {MOTIONS.map(([name, use, duration, ease]) => <Runner key={name} {...{ name, use, duration, ease }} />)}
      </Section>

      <section id="components" className="doc-section">
        <div className="doc-wrap"><h2 className="ds-t-page">Components</h2></div>

        <Spec name="Button" use="Blue for the main action, outlined for the second, neutral over color. Hovering an outlined button fills it." code={`<Button>Learn more</Button>\n<Button variant="secondary" href="/buy">Buy</Button>\n<Button variant="neutral" size="lg">Listen now</Button>`}>
          <div className="doc-wrap">
            {["light", "dark"].map((theme) => (
              <div className="stage stack" data-theme={theme} key={theme}>
                {["lg", "md", "sm"].map((size) => (
                  <div className="ds-actions" key={size}>
                    <DS.Button size={size}>Learn more</DS.Button><DS.Button size={size} variant="secondary">Buy</DS.Button><DS.Button size={size} variant="neutral">Listen now</DS.Button><DS.Button size={size} disabled>Unavailable</DS.Button>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </Spec>
        <Spec name="Link and icon button" use="Links carry a chevron when they lead to another page. Icon buttons are 36 px circles for moving through content." code={`<TextLink href="/compare">Compare all models</TextLink>\n<IconButton icon={Plus} label="Add to bag" />`}>
          <div className="doc-wrap"><div className="stage ds-actions"><DS.TextLink href="#cards">See all cards</DS.TextLink><DS.IconButton icon={Plus} label="Add" /><DS.IconButton icon={ArrowRight} label="Continue" /><DS.IconButton icon={Plus} label="Add, unavailable" disabled /></div></div>
        </Spec>

        <div id="navigation">
          <Spec name="Global nav, local nav and ribbon" use="All three are live at the top of this page. The global nav scrolls away and the local nav stays. Point at Foundations to open the flyout." code={`<GlobalNav brand="Acorn" items={[{ label, href, flyout }]} />\n<Ribbon>Free delivery until Friday.</Ribbon>\n<LocalNav title="Product" items={links} action={<Button />} />`}>
            <div className="doc-wrap"><DS.Button href="#">Back to the top</DS.Button></div>
          </Spec>
          <Spec name="Chapter nav" use="An icon row for jumping between products or sections. Scrolls sideways when it runs out of room." code={`<ChapterNav label="Chapters"\n  items={[{ label, href, icon: Palette }]} />`}>
            <div className="doc-wrap"><DS.ChapterNav label="Chapter nav example" items={[{ ...link("Color", "#color"), icon: Palette }, { ...link("Type", "#type"), icon: Type }, { ...link("Layout", "#layout"), icon: LayoutGrid }]} /></div>
          </Spec>
        </div>

        <div id="tiles">
          <Spec name="Tile" use="The homepage building block: headline, one line of support, at most two buttons, then the picture. Set the theme per tile." code={`<div className="ds-tiles ds-tiles--2">\n  <Tile headline="Type" subhead="…" actions={…} />\n  <Tile theme="dark" headline="Color" subhead="…" />\n</div>`}>
            <div className="ds-tiles ds-tiles--2">
              <DS.Tile as="h4" headline="Light" subhead="For most things." actions={<DS.Button href="#type">Learn more</DS.Button>}><span className="art-type" aria-hidden>Li</span></DS.Tile>
              <DS.Tile as="h4" theme="dark" headline="Dark" subhead="For the things that glow." actions={<><DS.Button href="#color">Learn more</DS.Button><DS.Button variant="secondary" href="#color">See colors</DS.Button></>}><span className="art-type" aria-hidden>Da</span></DS.Tile>
            </div>
          </Spec>
          <Spec name="Section header" use="A statement on the left, a way out on the right. The Store variation finishes the thought in gray." code={`<SectionHeader title="Explore the lineup." action={<TextLink />} />\n<SectionHeader title="The latest." second="Take a look." />`}>
            <div className="doc-wrap"><DS.SectionHeader title="Explore the lineup." action={<DS.TextLink href="#cards">Compare all cards</DS.TextLink>} /><DS.SectionHeader title="The latest." second="Take a look at what’s new." /></div>
          </Spec>
        </div>
      </section>

      <section id="cards" className="doc-section doc-section--grey">
        <div className="doc-wrap"><DS.SectionHeader title="Cards and galleries." /></div>
        <Spec name="Feature card" use="400 by 500 px. Tells one story and opens one page. Color it for a campaign." code={`<Shelf label="The latest">\n  <FeatureCard href eyebrow title body color theme />\n</Shelf>`}>
          <DS.Shelf label="Feature cards">
            <DS.FeatureCard href="#components" eyebrow="Actions" title="Press anything." body="Three variants, three sizes, both themes." color="var(--ds-rose)"><div className="zoom" inert><DS.Button size="lg" variant="neutral">Press</DS.Button></div></DS.FeatureCard>
            <DS.FeatureCard href="#forms" eyebrow="Forms" title="Pick a finish." body="Swatches with room for a thumb." color="var(--ds-sky)"><div className="zoom" inert><DS.ColorPicker legend="Finish" value="blue" options={FINISHES} onChange={() => {}} /></div></DS.FeatureCard>
            <DS.FeatureCard href="#type" eyebrow="Type" title="Say it large." body="Headlines from 24 to 80 pixels." theme="dark"><span className="art-type" aria-hidden>Gg</span></DS.FeatureCard>
            <DS.FeatureCard href="#motion" eyebrow="Motion" title="Land softly." body="One curve does most of it." color="var(--ds-butter)"><Curve stroke="#1d1d1f" /></DS.FeatureCard>
          </DS.Shelf>
        </Spec>
        <Spec name="Product card" use="313 by 500 px. Picture, finishes, badge, name, price. The whole card is the link." code={`<ProductCard href badge="New" name="Pill button"\n  detail="From $249" finishes={[{ name, color }]}>\n  <img … />\n</ProductCard>`}>
          <DS.Shelf label="Product cards">
            <DS.ProductCard href="#components" badge="New" name="Pill button" detail="From 26 px to 44 px tall" finishes={FINISHES.map((f) => ({ name: f.label, color: f.color }))}><div className="zoom" inert><DS.Button size="lg">Buy</DS.Button></div></DS.ProductCard>
            <DS.ProductCard href="#components" badge="Two finishes" name="Icon button" detail="36 px across" finishes={[{ name: "Silver", color: "#e8e8ed" }, { name: "Graphite", color: "#333336" }]}><div className="zoom" inert><DS.IconButton icon={Plus} label="Add" /></div></DS.ProductCard>
            <DS.ProductCard href="#forms" name="Text field" detail="56 px tall"><div inert style={{ width: "100%" }}><DS.TextField label="Email" /></div></DS.ProductCard>
            <DS.ProductCard href="#disclosure" name="Tabs" detail="56 px platter, 44 px tab"><div inert><DS.Tabs label="Example" tabs={[{ label: "One" }, { label: "Two" }]} /></div></DS.ProductCard>
            <DS.ProductCard href="#forms" name="Color picker" detail="36 px target, 28 px swatch"><div className="zoom" inert><DS.ColorPicker legend="Finish" value="silver" options={FINISHES} onChange={() => {}} /></div></DS.ProductCard>
          </DS.Shelf>
        </Spec>
        <Spec name="Media gallery" use="One large slide with its neighbors showing. Starts paused, and stays paused for people who reduce motion." code={`<MediaGallery label="Entertainment" autoPlay\n  slides={[{ label, content }]} />`}>
          <DS.MediaGallery label="Type sizes" slides={SLIDES} />
        </Spec>
      </section>

      <section id="forms" className="doc-section">
        <div className="doc-wrap"><DS.SectionHeader title="Forms that feel like choosing." /></div>
        <Spec name="Option group and color picker" use="Selection is a 2 px blue edge. Both use radio buttons underneath, so arrow keys work." code={`<OptionGroup legend="Storage" options={…} value onChange />\n<ColorPicker legend="Finish" options={…} value onChange />`}>
          <div className="doc-wrap"><ChoiceDemo /></div>
        </Spec>
        <Spec name="Text field and select" use="The label floats up once there is something to read. Errors say how to fix the problem." code={`<TextField label="Email" error="Enter an email like name@example.com." />\n<SelectField label="Country">…</SelectField>`}>
          <div className="doc-wrap"><FieldDemo /></div>
        </Spec>
      </section>

      <section id="disclosure" className="doc-section" style={{ paddingBottom: 130 }}>
        <div className="doc-wrap"><DS.SectionHeader title="More, when you ask for it." /></div>
        <Spec name="Tabs" use="A pill platter for swapping one view for another. Arrow keys move between tabs." code={`<Tabs label="Surfaces" tabs={[{ label, content }]} />`}>
          <div className="doc-wrap"><DS.Tabs label="Surfaces" tabs={[["Tile", "Full-bleed with square corners. Reserve it for the homepage."], ["Card", "28 px corners and a soft shadow. Use it in shelves."], ["Dialog", "28 px corners over a blurred page. Use it for detail."]].map(([label, text]) => ({ label, content: <p className="ds-t-lead" style={{ textAlign: "center" }}>{text}</p> }))} /></div>
        </Spec>
        <Spec name="Accordion" use="One panel open at a time, divided by a single line." code={`<Accordion items={[{ title, content }]} />`}>
          <div className="doc-wrap" style={{ maxWidth: 760 }}><DS.Accordion items={[
            { title: "When should a button be blue?", content: "When it is the main thing to do in that tile. One blue button per tile." },
            { title: "How does dark mode work?", content: "Dark is a choice made for each section, as it is on the Apple homepage. Set data-theme=\"dark\" on any element." },
            { title: "Which font is this?", content: "San Francisco on Apple devices and Inter everywhere else. Apple licenses San Francisco for its own platforms only." },
          ]} /></div>
        </Spec>
        <Spec name="Dialog" use="For detail that should not cost a page load. Closes with Escape, the button, or a click outside." code={`<Dialog open={open} onClose={close} title="Details">\n  …\n</Dialog>`}>
          <div className="doc-wrap"><DialogDemo /></div>
        </Spec>
      </section>
    </main>

    <DS.Footer
      footnotes={["Type and tile sizes were measured at 1440, 834 and 390 px wide.", "Text field, dialog, card hover shadow, dark surface grays, and the medium and small sizes of page and section headers are inferred; the measured pages did not show them."]}
      columns={[{ title: "Foundations", links: FOUNDATIONS }, { title: "Components", links: COMPONENTS.slice(0, 3) }, { title: "More components", links: COMPONENTS.slice(3) }]}
      legal="Independent study. Apple and San Francisco are trademarks of Apple Inc."
    />
  </>
);

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
