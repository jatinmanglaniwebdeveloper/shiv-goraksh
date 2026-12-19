/* eslint-disable @next/next/no-img-element */
// PDF / print ka design. Ye screen par chhupa rehta hai aur sirf print ke time dikhta hai.
// Design badalna ho to yahan ka HTML aur globals.css ke neeche wale ".pr-*" styles badlein.
import { memo } from "react";
import Mandala from "./Mandala";
import ChalisaCover from "./ChalisaCover";
import type { Chalisa, Page } from "../data";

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
      {lines.map((l, i) => (
        <span key={`${i}-${l}`}>{l}</span>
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
  // sirf text wala panna (tasveer nahi)
  if (p.couplets || p.paras) {
    const prose = !!p.paras;
    return (
      <PaperSheet>
        {p.title &&
          (prose ? (
            <p className="pr-pillh">{p.title}</p>
          ) : (
            <>
              <p className="pr-head">{p.title}</p>
              <Divider color={GOLD_PAPER} />
            </>
          ))}
        {p.quote && (
          <p className="pr-quote">
            {p.quote.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        )}
        {p.lead && <p className="pr-lead">{p.lead}</p>}
        {p.intro && (
          <div className="pr-tx-intro">
            {p.introLabel && <p className="pr-lab">{p.introLabel}</p>}
            <Verse lines={p.intro} />
            <Divider color={GOLD_PAPER} />
          </div>
        )}
        {p.paras && (
          <div className="pr-paras">
            {p.paras.map((t) => (
              <p key={t.slice(0, 24)}>{t}</p>
            ))}
          </div>
        )}
        {p.couplets && (
          <div className="pr-tx-body">
            {p.couplets.map((c, ci) => (
              <Verse key={`${ci}-${c[0]}`} lines={c} />
            ))}
          </div>
        )}
        {p.outro && (
          <div className="pr-tx-intro">
            {!p.paras && <Divider color={GOLD_PAPER} />}
            {p.outroLabel && <p className={prose ? "pr-pillh" : "pr-lab"}>{p.outroLabel}</p>}
            <Verse lines={p.outro} />
          </div>
        )}
        {p.sign && (
          <p className="pr-sign">
            {p.sign.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </p>
        )}
        <div className="pr-num"><span>{p.n}</span></div>
      </PaperSheet>
    );
  }
  return (
    <PaperSheet>
      {p.title && (
        <>
          <p className="pr-head">{p.title}</p>
          <Divider color={GOLD_PAPER} />
        </>
      )}
      {p.top && <div className="pr-vbox pr-top"><Verse lines={p.top} /></div>}
      {p.img && <div className="pr-imgbox"><img src={p.img} alt="" /></div>}
      {p.caption && <p className="pr-cap">{p.caption}</p>}
      {p.bottomLabel && <p className="pr-lab">{p.bottomLabel}</p>}
      {p.bottom && <div className="pr-vbox"><Verse lines={p.bottom} /></div>}
      <div className="pr-num"><span>{p.n}</span></div>
    </PaperSheet>
  );
}

function ChalisaPrint({ chalisa }: { chalisa: Chalisa }) {
  const { invocation } = chalisa;
  return (
    <div className="print-root" aria-hidden>
      {/* cover */}
      <section className="pr-sheet">
        <ChalisaCover chalisa={chalisa} imgClassName="pr-front" />
      </section>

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

      {/* back cover */}
      <DarkSheet>
        <p className="pr-bk-head">{chalisa.backCover.heading}</p>
        <Divider color={GOLD_DARK} />
        <ul className="pr-bk-list">
          {chalisa.backCover.services.map((t) => (
            <li key={t}>
              <i />
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <Divider color={GOLD_DARK} />
        <p className="pr-bk-note">{chalisa.backCover.note}</p>
        <div className="pr-bk-plaque">
          <small>{chalisa.backCover.mathadhish.label}</small>
          <b>{chalisa.backCover.mathadhish.name}</b>
        </div>
        <p className="pr-bk-dham">{chalisa.backCover.dham}</p>
        <p className="pr-bk-addr">
          {chalisa.backCover.address.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </p>
        <p className="pr-bk-phone">
          {chalisa.backCover.phoneLabel}: {chalisa.backCover.phone}
        </p>
      </DarkSheet>
    </div>
  );
}

export default memo(ChalisaPrint);
