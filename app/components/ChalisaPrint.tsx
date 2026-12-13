/* eslint-disable @next/next/no-img-element */
// PDF / print ka design. Ye screen par chhupa rehta hai aur sirf print ke time dikhta hai.
// Design badalna ho to yahan ka HTML aur globals.css ke neeche wale ".pr-*" styles badlein.
import Mandala from "./Mandala";
import { MOOL_MANTRA, type Chalisa, type Page } from "../data";

const GOLD_DARK = "#f6b93b";
const GOLD_PAPER = "#c98a12";

function Corners({ color }: { color: string }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className={`pr-co pr-co${i}`}>
          <svg viewBox="0 0 40 40" fill="none" stroke={color} strokeWidth="1.2">
            <path d="M3 37 V3 H37" />
            <path d="M8 37 V8 H37" strokeOpacity=".5" />
            <path d="M3 3 l6 6 l-6 6 l-6 -6z" transform="translate(4 4) scale(.8)" fill={color} stroke="none" />
          </svg>
        </div>
      ))}
    </>
  );
}

function Divider({ color }: { color: string }) {
  return (
    <svg className="pr-divider" viewBox="0 0 120 12">
      <path d="M0 6 H46" stroke={color} strokeWidth=".8" />
      <path d="M74 6 H120" stroke={color} strokeWidth=".8" />
      <path d="M60 0 L66 6 L60 12 L54 6Z" fill={color} />
      <circle cx="48" cy="6" r="1.6" fill={color} />
      <circle cx="72" cy="6" r="1.6" fill={color} />
    </svg>
  );
}

function Verse({ lines }: { lines: string[] }) {
  return (
    <p className="pr-verse">
      {lines.map((l) => (
        <span key={l}>{l}</span>
      ))}
    </p>
  );
}

function DarkSheet({ children }: { children: React.ReactNode }) {
  return (
    <section className="pr-sheet pr-dark">
      <Mandala className="pr-bgm pr-bgm-dark" />
      <div className="pr-frame pr-f1" />
      <div className="pr-frame pr-f2" />
      <Corners color={GOLD_DARK} />
      <div className="pr-cv">{children}</div>
    </section>
  );
}

function PaperSheet({ children }: { children: React.ReactNode }) {
  return (
    <section className="pr-sheet pr-paper">
      <Mandala className="pr-bgm pr-bgm-paper" />
      <div className="pr-frame pr-f1 pr-gold" />
      <div className="pr-frame pr-f2 pr-gold" />
      <Corners color={GOLD_PAPER} />
      <div className="pr-inner">{children}</div>
    </section>
  );
}

function PageSheet({ p }: { p: Page }) {
  return (
    <PaperSheet>
      {p.title && (
        <>
          <p className="pr-head">{p.title}</p>
          <Divider color={GOLD_PAPER} />
        </>
      )}
      <div className="pr-vbox pr-top"><Verse lines={p.top} /></div>
      <div className="pr-imgbox"><img src={p.img} alt="" /></div>
      {p.caption && <p className="pr-cap">{p.caption}</p>}
      {p.bottomLabel && <p className="pr-lab">{p.bottomLabel}</p>}
      <div className="pr-vbox"><Verse lines={p.bottom} /></div>
      <div className="pr-num"><span>{p.n}</span></div>
    </PaperSheet>
  );
}

export default function ChalisaPrint({ chalisa }: { chalisa: Chalisa }) {
  const { invocation } = chalisa;
  return (
    <div className="print-root" aria-hidden>
      {/* cover */}
      <DarkSheet>
        <div className="pr-om pr-foil">ॐ</div>
        <div className="pr-ctitle pr-foil">{chalisa.title}</div>
        <Divider color={GOLD_DARK} />
        <div className="pr-imgring"><img src={chalisa.cover} alt="" /></div>
        <div className="pr-pill">{MOOL_MANTRA}</div>
        <div className="pr-tag">ॐ श्री गुरु गोरक्षनाथाय नमः</div>
      </DarkSheet>

      {/* aarambh */}
      <PaperSheet>
        <p className="pr-head">{invocation.head}</p>
        <Divider color={GOLD_PAPER} />
        <div className="pr-imgbox"><img src={invocation.img} alt="" /></div>
        <div className="pr-vbox pr-tall"><Verse lines={invocation.verse} /></div>
        <div className="pr-num"><span>ॐ</span></div>
      </PaperSheet>

      {chalisa.pages.map((p) => (
        <PageSheet key={p.n} p={p} />
      ))}

      {/* end */}
      <DarkSheet>
        <div className="pr-om pr-big pr-foil">॥</div>
        <div className="pr-pill pr-pill-big">{MOOL_MANTRA}</div>
        <Divider color={GOLD_DARK} />
        <div className="pr-mool">
          गोरक्ष कहे सुख उपजे, गोरक्ष कहे दुःख जाये।
          <br />
          शिव गोरक्ष रटते रहो, जन्म मरण मिट जाये।
        </div>
        <div className="pr-tag">ॐ श्री गुरु गोरक्षनाथाय नमः</div>
      </DarkSheet>
    </div>
  );
}
