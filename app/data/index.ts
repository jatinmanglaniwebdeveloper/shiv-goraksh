import type { Chalisa } from "./types";
import { thakurnath } from "./chalisas/thakurnath";
import { gorakshnath } from "./chalisas/gorakshnath";

export type { Chalisa, Page, BackCover } from "./types";

export const MOOL_MANTRA = "शिव गोरक्ष";

// Naya chalisa add karne ke liye: data/chalisas/<naam>.ts banao aur yahan list me daal do.
export const chalisas: Chalisa[] = [thakurnath, gorakshnath];

export const getChalisa = (slug: string) => chalisas.find((c) => c.slug === slug);
