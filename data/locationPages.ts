export type LocationPage = {
  name: string;
  slug: string;
  distance: string;
  postcodes: string[];
  intro: string;
  featured: string[];
  nearby?: string;
};

// Location-specific details below mirror the client's supplied page brief.
export const locationPages: LocationPage[] = [
  { name: "Luton", slug: "electrician-luton", distance: "Our home town", postcodes: ["LU1", "LU2", "LU3", "LU4"], intro: "Luton is where we're based, so this is where we can usually get to fastest. A lot of our work here is in the terraced streets around High Town, Bury Park and Biscot, where older wiring and fuse boxes are common, and in the large number of rented homes that need regular EICRs.", featured: ["EICR landlord inspections", "Consumer unit changes", "Fault finding and repairs"] },
  { name: "North London", slug: "electrician-north-london", distance: "About 45 minutes down the M1", postcodes: ["N1–N22", "NW postcodes by arrangement"], intro: "We cover North London for planned work and landlord portfolios. Many of our London customers are landlords with HMOs and converted flats who need certificates and fire alarm work done to a deadline.", featured: ["Emergency lighting and smoke alarms", "EICR landlord inspections", "Rewires"] },
  { name: "Milton Keynes", slug: "electrician-milton-keynes", distance: "About 35 minutes up the M1", postcodes: ["MK1–MK15", "MK17", "MK19"], intro: "Milton Keynes has a lot of newer housing, so the work here is often about adding to what's already there: garden offices, outdoor power, extra sockets and lighting in extensions, and CCTV for driveways.", featured: ["Garden and external power", "Electrical installation", "CCTV"] },
  { name: "Bedford", slug: "electrician-bedford", distance: "About 35 minutes via the A6", postcodes: ["MK40", "MK41", "MK42", "MK44", "MK45"], intro: "Bedford's Victorian and Edwardian houses near the town centre and river often still have original or partly upgraded wiring. Rewires and consumer unit changes are common jobs here, alongside EICRs for rented homes.", featured: ["Rewires", "Consumer unit changes", "EICR landlord inspections"] },
  { name: "Leighton Buzzard", slug: "electrician-leighton-buzzard", distance: "About 25 minutes from Luton", postcodes: ["LU7"], intro: "In Leighton Buzzard and Linslade we do a mix of fault finding and improvements for families: new kitchen circuits, outdoor power for gardens and garages, and replacing older consumer units.", featured: ["Fault finding and repairs", "Garden and external power", "Consumer unit changes"] },
  { name: "Harpenden", slug: "electrician-harpenden", distance: "About 15 minutes from Luton", postcodes: ["AL5"], intro: "Harpenden is close by, so we can often come out the same day. Larger family homes here mean a lot of lighting upgrades, garden power and full rewires during renovations.", featured: ["Electrical installation", "Garden and external power", "Rewires"] },
  { name: "St Albans", slug: "electrician-st-albans", distance: "About 25 minutes from Luton", postcodes: ["AL1", "AL2", "AL3", "AL4"], intro: "St Albans has a big private rental market and a lot of period property. Landlords use us for EICRs and remedial work, and homeowners for careful rewires that keep disruption to period features to a minimum.", featured: ["EICR landlord inspections", "Rewires", "Consumer unit changes"] },
  { name: "Hitchin", slug: "electrician-hitchin", distance: "About 25 minutes from Luton", postcodes: ["SG4", "SG5"], intro: "In Hitchin we often work on older cottages and townhouses around the market square, where fault finding and careful upgrades matter more than a quick fix.", featured: ["Fault finding and repairs", "Consumer unit changes", "Electrical installation"] },
  { name: "Letchworth Garden City", slug: "electrician-letchworth-garden-city", distance: "About 30 minutes from Luton", postcodes: ["SG6"], intro: "Many of Letchworth's early 20th-century houses have had piecemeal electrical changes over the years. An EICR is often the first step, followed by a consumer unit change or partial rewire.", featured: ["EICR landlord inspections", "Rewires", "Consumer unit changes"] },
  { name: "Stevenage", slug: "electrician-stevenage", distance: "About 30 minutes from Luton", postcodes: ["SG1", "SG2"], intro: "Stevenage's post-war new town housing and its flats and HMOs keep us busy with landlord certificates, fire alarm upgrades and consumer unit replacements.", featured: ["Emergency lighting and smoke alarms", "EICR landlord inspections", "PAT testing"] },
  { name: "Hatfield", slug: "electrician-hatfield", distance: "About 30 minutes from Luton", postcodes: ["AL9", "AL10"], intro: "Hatfield's student lets and shared houses near the university mean HMO compliance is a big part of our work here: interlinked alarms, emergency lighting, EICRs and PAT testing between tenancies.", featured: ["Emergency lighting and smoke alarms", "PAT testing", "EICR landlord inspections"] },
  { name: "Welwyn Garden City", slug: "electrician-welwyn-garden-city", distance: "About 30 minutes from Luton", postcodes: ["AL7", "AL8"], intro: "In Welwyn Garden City we mostly help homeowners improve what they've got: lighting, extra sockets, garden power and CCTV, with consumer unit changes where older boards are still in place.", featured: ["Electrical installation", "CCTV", "Garden and external power"] },
];

export function getLocationBySlug(slug: string) {
  return locationPages.find((location) => location.slug === slug);
}

export const locationHref = (location: LocationPage) => `/${location.slug}`;
