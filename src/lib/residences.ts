import { getDb } from "./mongo";
import type { ResidenceType } from "./listing";

export type Currency = "EUR" | "USD" | "GBP" | "NGN";

/** One row of the title audit, e.g. "Certificate of Occupancy" / "File ABJ-MT-4029" / "Lands Registry, Alausa" / "Verified" */
export type TitleDocument = { name: string; detail?: string; authority?: string; status: string };
/** A due-diligence question with the legal desk's answer */
export type Faq = { q: string; a: string };
/** A nearby landmark, the drive time, and an optional note like "8.4 km via expressway" */
export type Nearby = { place: string; minutes: number; note?: string };
/** A technical ledger row, e.g. "Topography" / "100% dry tableland" / "14m above sea level" */
export type LedgerRow = { label: string; value: string; note?: string };
/** A vendor payment option, e.g. 12 months: 10M deposit, 3.33M/mo, 50M total */
export type PaymentPlan = { tenor: string; deposit: number; monthly?: number; total: number; handover?: string };
/** A one-off statutory or conveyance fee */
export type Fee = { label: string; amount: number; note?: string };

// Re-exported so server code can keep importing from here
export { RESIDENCE_TYPES, isLand } from "./listing";

export type Residence = {
  slug: string;
  name: string;
  issueNumber: string;
  status: "Available" | "Reserved" | "In Confidence" | "Sold";
  tagline: string;
  abstract: string;
  body: string[];
  location: { town: string; region: string; country: string; lat: number; lng: number };
  architect: { name: string; year: number; studio?: string };
  price: number;
  currency: Currency;
  beds: number;
  baths: number;
  receptionRooms: number;
  interiorArea: number;
  plotArea: number;
  pool: boolean;
  tenure: "Freehold" | "Leasehold";
  type: ResidenceType;
  cover: string;
  gallery: string[];
  features: string[];
  agentSlug: string;

  /* Optional dossier extras. Each section on the detail page only
     appears when its field has content, so older listings are unaffected. */
  titleDocs?: TitleDocument[];
  videoUrl?: string; // YouTube, Vimeo, or a direct .mp4 link
  faqs?: Faq[];
  nearby?: Nearby[];
  ledger?: LedgerRow[]; // technical matrix; replaces the default spec grid when filled
  paymentPlans?: PaymentPlan[];
  fees?: Fee[];

  /* Sale vs rent. Missing means "sale", so every existing listing stays a sale. */
  listing?: "sale" | "rent";
  /** Rent extras, all in the listing currency. `price` holds the annual rent. */
  rent?: RentTerms;

  /* Landlord submissions arrive as hidden drafts for staff to review.
     Missing `published` means published, so existing listings stay visible. */
  published?: boolean;
  review?: {
    state: "pending" | "approved";
    submittedAt: string;
    landlord: LandlordContact;
    photoLinks?: string[]; // landlord-supplied links, for staff only, never rendered publicly
  };
};

export type RentTerms = {
  serviceCharge: number; // per year
  caution: number; // refundable deposit
  legal: number; // tenancy agreement fee
  agency: number; // agency commission
  upfrontYears: 1 | 2; // how many years' rent is due upfront
};
export type LandlordContact = { name: string; email: string; phone: string; company?: string };


/** All residences from MongoDB, newest first by issueNumber. */
// Public pages only ever see published listings. `$ne: false` also matches
// older documents that have no `published` field at all.
const PUBLIC = { published: { $ne: false } };

/** Published residences, for the public site. */
export async function listResidences(): Promise<Residence[]> {
  const db = await getDb();
  const docs = await db.collection("residences").find(PUBLIC).toArray();
  return docs.map(stripMongoId);
}

/** Single published residence by slug, or null (drafts return null too). */
export async function getResidence(slug: string): Promise<Residence | null> {
  const db = await getDb();
  const doc = await db.collection("residences").findOne({ slug, ...PUBLIC });
  if (!doc) return null;
  return stripMongoId(doc);
}

/** ADMIN ONLY: every residence including unpublished landlord drafts. */
export async function listAllResidences(): Promise<Residence[]> {
  const db = await getDb();
  const docs = await db.collection("residences").find({}).toArray();
  return docs.map(stripMongoId);
}

/** ADMIN ONLY: a residence by slug even if it's an unpublished draft. */
export async function getAnyResidence(slug: string): Promise<Residence | null> {
  const db = await getDb();
  const doc = await db.collection("residences").findOne({ slug });
  if (!doc) return null;
  return stripMongoId(doc);
}

/** Unique list of region names across all residences. */
export async function listRegions(): Promise<string[]> {
  const all = await listResidences();
  return Array.from(new Set(all.map((r) => r.location.region)));
}

/** MongoDB documents include an _id field we don't want in our type. */
function stripMongoId(doc: Record<string, unknown>): Residence {
  const { _id, ...rest } = doc;
  void _id;
  return rest as unknown as Residence;
}
