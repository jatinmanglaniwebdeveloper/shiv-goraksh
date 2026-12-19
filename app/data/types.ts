// Do tarah ke panne: (1) tasveer wala — top + img + bottom, (2) sirf text wala — couplets (chaupai) ki list.
export type Page = {
  n: number;
  top?: string[];
  bottom?: string[];
  img?: string;
  caption?: string;
  title?: string;
  bottomLabel?: string;
  // sirf text wale pannon ke liye
  compact?: boolean; // zyada panktiyon wale panne par chhota font
  couplets?: string[][]; // har item = ek chaupai (2 panktiyan)
  introLabel?: string; // jaise "दोहा"
  intro?: string[]; // chaupai se pehle ka doha
  outroLabel?: string;
  outro?: string[]; // chaupai ke baad ka doha
  // gadya (vachan) wale pannon ke liye
  quote?: string[]; // neele rang me ubhri hui panktiyan (title ke neeche)
  lead?: string; // jaise "अर्थात्" — paras se pehle chhota label
  paras?: string[]; // barabar (justify) paragraph
  sign?: string[]; // aakhir me hastakshar jaisi panktiyan (jaise मठाधीश ka naam)
};

// Peeche ke cover (back page) ki jaankari — screen aur PDF dono me yahin se aati hai.
export type BackCover = {
  heading: string;
  services: string[];
  note: string; // mathadhish se pehle ki line
  mathadhish: { label: string; name: string };
  dham: string;
  address: string[];
  phoneLabel: string;
  phone: string; // sirf digits
};

export type Kind = "chalisa" | "aarti" | "vachan";

export type Chalisa = {
  kind?: Kind; // filter ke liye. Na diya ho to slug me "aarti" ho to आरती, "vachan" ho to वचन, warna चालीसा
  slug: string; // URL: /chalisa/<slug>
  title: string; // Hindi title
  titleEn: string;
  cover: string; // image on the invocation page
  front?: string; // front cover image (card + book cover + print cover). Na diya ho to ChalisaCover khud design banata hai
  audio?: string; // diya ho to book me on/off audio button aata hai
  audioLabel?: string; // audio button ka naam (na diya ho to "▶ आरती सुनें")
  invocation: { head: string; img: string; verse: string[] };
  pages: Page[];
  backCover: BackCover;
};
