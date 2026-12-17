import type { Chalisa } from "./types";
import { thakurnath } from "./chalisas/thakurnath";
import { thakurnathAarti } from "./chalisas/thakurnath-aarti";
import { somnathAarti } from "./chalisas/somnath-aarti";
import { gorakshnath } from "./chalisas/gorakshnath";
import { hanuman } from "./chalisas/hanuman";

export type { Chalisa, Page, BackCover } from "./types";

export const MOOL_MANTRA = "शिव गोरक्ष";

// Naya chalisa add karne ke liye: data/chalisas/<naam>.ts banao aur yahan list me daal do.
export const chalisas: Chalisa[] = [thakurnath, gorakshnath, thakurnathAarti, somnathAarti, hanuman];

export const getChalisa = (slug: string) => chalisas.find((c) => c.slug === slug);
