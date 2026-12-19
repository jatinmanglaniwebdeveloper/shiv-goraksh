import type { Chalisa, Page } from "../types";
import { thakurnath } from "./thakurnath";

// Text kept exactly as printed in the booklet (सतगुरू अनमोल वचन, printed pages 29-30).
// Tasveer: public/satguru/cover.webp (cover + aarambh ka panna).

const GURUS = "/satguru/cover.webp"; // front photo ka clean crop — cover aur aarambh dono panno par

const pages: Page[] = [
  {
    n: 1,
    title: "सतगुरू अनमोल वचन",
    quote: ["कर्म ही कामधेनू है। प्रार्थना ही पारसमंणी है।", "ईश्वरीय शक्ति ही असम्भव की सम्भव बनाती है।"],
    lead: "अर्थात्",
    paras: [
      "श्रीराम चन्द्र जी के गुरू वशिष्ठ जी के पास कामधेनू गाय एवं गुरु की तपस्या का प्रताप था जिससे हर वस्तु की प्राप्ति होती थी ऐसी कोई पारसमंणी दुनिया में नही जिसके लगने से कोई वस्तु सोना बन जाए अपनी प्रार्थना में विश्वास श्रद्धा व गुरु के प्रति निष्ठा सच्ची होनी चाहिए तो गुरू कृपा करते हैं। जिस प्रकार एक मुजरिम व मजिस्ट्रेट के बीच में वकील होता है जो अपने किलाइंट को बचाने के लिए जज को कानून बताकर अपने किलाइंट को बचाता है। उसी प्रकार गुरु अपने शिष्य को कष्टों से निकालने के लिए प्रभू से प्रार्थना करता है व अपने तपस्या के बल से हमको कष्टों से बचाता है। अतः अपने कुल गुरू व गुरू",
    ],
  },
  {
    n: 2,
    paras: [
      "दरबार के प्रति सच्ची निष्ठा होने से भक्तों का कल्याण होता है। दर–दर भटकने से शिष्य भ्रमित होता है। अपने गुरू के प्रति श्रद्धा व विश्वास होने से कामनाओं की पूर्ति होती है।",
    ],
    couplets: [["गुरुब्रह्मा गुरुर्विष्णु, गुरुर्देवो महेश्वरः।", "गुरुः साक्षात् परंब्रह्म तस्मै श्री गुरुवे नमः।।"]],
    compact: true,
    outroLabel: "सिद्ध मनोकामना पूर्ण गुरु गायत्री",
    outro: ["ॐ प्रब्रह्माय विदम्हे गुरुदेव ठाकुर नाथाय", "घीमही तन्नो गुरु आदि नाथ प्रचोदयात्"],
    sign: [":–मठाधीशः–", "पीर गुरु डा. शंकरनाथ योगी"],
  },
];

export const satguruAnmolVachan: Chalisa = {
  kind: "vachan",
  slug: "satguru-anmol-vachan",
  title: "श्री सतगुरु अनमोल वचन",
  titleEn: "Shri Satguru Anmol Vachan",
  cover: GURUS, // front hata diya: ChalisaCover ab baaki chalisa jaisa cover khud design karta hai (invocation + title + tasveer + mool mantra)
  invocation: {
    head: "ॐ श्री गुरु गोरक्षनाथाय: नमः",
    img: GURUS,
    verse: ["श्री सतगुरु देव की जय"],
  },
  pages,
  backCover: thakurnath.backCover,
};