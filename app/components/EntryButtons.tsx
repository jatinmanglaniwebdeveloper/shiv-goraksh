import Link from "next/link";

// Home page ke buttons. Styling globals.css ke `.entry-*` classes me hai.
// Mobile par dono buttons ek hi row me aate hain, bade screen par bhi ek row me.
const items = [
  { href: "/chalisa", title: "चालीसा संग्रह" },
  { href: "/about", title: "धाम के बारे में" },
];

export default function EntryButtons() {
  return (
    <nav aria-label="मुख्य मेनू" className="mt-10 px-4 sm:mt-12 sm:px-5">
      <div className="entry-row">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="entry-btn">
            <span className="entry-title">{it.title}</span>
            <i aria-hidden />
          </Link>
        ))}
      </div>
    </nav>
  );
}
