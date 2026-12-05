// City landing pages on Alex's main site (besthomesorangecounty.com). Only add a city here after confirming the page
// appears in a WebSearch restricted to besthomesorangecounty.com (the site blocks automated fetches, so do not guess URLs).
// Comparison posts ("San Clemente vs <city>") should link the matching page below in a cta and in `links`.
export const altCities: { slug: string; name: string; href: string }[] = [
  { slug: "costa-mesa", name: "Costa Mesa", href: "https://www.besthomesorangecounty.com/costa-mesa/" },
  { slug: "dana-point", name: "Dana Point", href: "https://www.besthomesorangecounty.com/dana-point/" },
  { slug: "newport-beach", name: "Newport Beach", href: "https://www.besthomesorangecounty.com/newport-beach/" },
  { slug: "rancho-mission-viejo", name: "Rancho Mission Viejo", href: "https://www.besthomesorangecounty.com/rancho-mission-viejo/" },
];

// Blog posts on Alex's main site that appeared in a WebSearch restricted to besthomesorangecounty.com (Dec 5, 2026).
// Labels are our own neutral wording, not his titles. Link the ones that match a comparison post's topic.
export const altBlogs: { city: string; label: string; href: string }[] = [
  { city: "costa-mesa", label: "Living in Costa Mesa: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/living-in-costa-mesa/" },
  { city: "costa-mesa", label: "Costa Mesa areas and home prices: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/best-areas-to-live-in-costa-mesa/" },
  { city: "costa-mesa", label: "Costa Mesa entry-level neighborhoods: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/most-affordable-neighborhoods-costa-mesa/" },
  { city: "costa-mesa", label: "Costa Mesa compared with Newport Beach: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/costa-mesa-vs-newport-beach-where-to-buy/" },
  { city: "newport-beach", label: "Newport Beach neighborhoods: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/blogbest-neighborhoods-newport-beach/" },
  { city: "irvine", label: "Irvine compared with Newport Beach: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/irvine-vs-newport-beach-buyer-guide/" },
  { city: "irvine", label: "Irvine cost of living: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/irvine-cost-of-living-2026/" },
  { city: "mission-viejo", label: "Mission Viejo, Aliso Viejo and Lake Forest compared: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/mission-viejo-lake-access-vs-aliso-viejo-lake-forest-guide/" },
  { city: "talega", label: "Ladera Ranch, Rancho Mission Viejo and Talega compared: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/ladera-ranch-vs-rancho-mission-viejo-vs-talega-south-oc-guide/" },
  { city: "san-clemente", label: "San Clemente surf-town buyer guide: Alex's guide", href: "https://www.besthomesorangecounty.com/blog/san-clemente-real-estate-surf-town-buyer-guide/" },
];
