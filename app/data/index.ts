import type { Chalisa } from "./types";
import { thakurnath } from "./chalisas/thakurnath";

export type { Chalisa, Page } from "./types";

export const MOOL_MANTRA = "शिव गोरक्ष";

// Naya chalisa add karne ke liye: data/chalisas/<naam>.ts banao aur yahan list me daal do.
export const chalisas: Chalisa[] = [thakurnath];

export const getChalisa = (slug: string) => chalisas.find((c) => c.slug === slug);
