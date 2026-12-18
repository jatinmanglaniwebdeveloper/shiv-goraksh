import type { Chalisa } from "../types";
import { thakurnath } from "./thakurnath";

// Text kept as printed in the booklet (हिगलाज माँ की आरती, printed page 48).
// Tasveer: public/chalisa/front-rich.webp — agar file ka extension alag ho (jpg/png/webp), to sirf neeche FRONT badlein.
const FRONT = "/chalisa/front-riching.webp";

const TITLE = "श्री हिंगलाज माता की आरती";
const SUB = "ओ हिगलाज तेरी आरती मन्च्छा देवी जी";

export const hinglajAarti: Chalisa = {
  slug: "hinglaj-aarti",
  title: TITLE,
  titleEn: "Shri Hinglaj Mata Ki Aarti",
  cover: FRONT,
  front: FRONT, // taiyaar front cover (front-rich) — card, book cover aur print cover sab par yahi dikhegi
  invocation: {
    head: "ॐ श्री गुरु गोरक्षनाथाय: नमः",
    img: FRONT,
    verse: ["हिगलाज माँ की आरती", SUB],
  },
  // Booklet jaisa: har bandh me numbering, uski do lines aur ant me tek (ओ/हो हिगलाज ...).
  pages: [
    { n: 1, title: TITLE, compact: true, intro: [SUB], couplets: [
      ["(१) पाँच समय माता करु आरती", "निराश दिन होते सहाई जी।", "ओ हिगलाज तेरी"],
      ["(२) नाये पिता भ प्रगट भयी जननी", "सन्तन सदा सहाई जी।", "ओ हिगलाज"],
      ["(३) जगमग जोत मन्दिर मे जागे", "गुगल धूप खिवाया जी।", "ओ हिगलाज"],
    ] },
    { n: 2, compact: true, couplets: [
      ["(४) उत्तर दक्षिण माता पूर्ण पश्चिम", "नव खण्ड तीर्थ निवाया जी।", "न्हो हिगलाज"],
      ["(५) ब्रह्या विष्णू सदा शिव स्वामी", "करन तुमारी माता सेवा जी।", "हो हिगलाज"],
      ["(६) नवई नाथ सिद्ध चौरासी सुमरन,", "सुमरन होत सदाई जी।", "हो हिगलाज"],
    ] },
    { n: 3, compact: true, couplets: [
      ["(७) चौसठ योगिन माता मंगल गावन", "पवन वीर बधाया जी।", "हो हिगलाज"],
      ["(८) नगें नगें पैर माता अकबर आया", "सोने का छतर चढ़ाया जी।", "हो हिगलाज तेरी"],
      ["(९) श्री राम जी के वचने लक्ष्मण बोले", "भेख की टेक रहाया जी।", "हो हिगलाज तेरी–२"],
    ] },
  ],
  backCover: thakurnath.backCover,
};
