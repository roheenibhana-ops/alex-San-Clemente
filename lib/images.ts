// Image slots. Add an entry when a photo is dropped into /public/images, and the matching card,
// hero, or tab picks it up automatically. Anything without an entry keeps its gradient look.
// Keys: "page:<name>", "hood:<slug>", "guide:<slug>", "post:<slug>", "food:<slug>".
export type Img = { src: string; alt: string };

export const images: Record<string, Img> = {
  "hood:sea-summit": {
    src: "/images/neighborhoods/sea-summit.jpg",
    alt: "Spanish-style homes with red tile roofs in Sea Summit, San Clemente, with the Pacific Ocean on the horizon",
  },
  "hood:downtown-pier-bowl": {
    src: "/images/neighborhoods/downtown-pier-bowl.jpg",
    alt: "Aerial view of the San Clemente Pier, beach and Pier Bowl shoreline",
  },
  "hood:shorecliffs": {
    src: "/images/neighborhoods/shorecliffs.jpg",
    alt: "Aerial view of an ocean-view home and neighboring rooftops above the Pacific in Shorecliffs, San Clemente",
  },
  "hood:forster-ranch": {
    src: "/images/neighborhoods/forster-ranch.jpg",
    alt: "Forster Ranch entrance monument sign surrounded by landscaping and palm trees in San Clemente",
  },
  "guide:beaches": {
    src: "/images/lifestyle/beaches.jpg",
    alt: "San Clemente Pier welcome sign with the Pacific Ocean and surfers beyond",
  },
  "guide:parks-trails": {
    src: "/images/lifestyle/parks-trails.jpg",
    alt: "Neighborhood park in San Clemente with mature trees, a walking path and a playground",
  },
  "post:buying-a-single-family-home-in-san-clemente": {
    src: "/images/blog/buying-a-single-family-home-in-san-clemente.jpg",
    alt: "Two-story single-family home with a tile roof and landscaped entry in San Clemente",
  },
  "post:moving-to-san-clemente-what-to-know": {
    src: "/images/blog/moving-to-san-clemente-what-to-know.jpg",
    alt: "Aerial view at sunset of a residential street with parked cars, mixed roof styles and palm trees, with the ocean and a pink and orange horizon beyond",
  },
  "guide:food-drink": {
    src: "/images/lifestyle/food-drink.jpg",
    alt: "Oceanfront pier restaurant deck with blue umbrellas above the surf in San Clemente",
  },
  "guide:local-tips": {
    src: "/images/lifestyle/local-tips.jpg",
    alt: "Train passing the San Clemente station sign beside palm trees and the tracks",
  },

  "post:pier-bowl-vs-talega": {
    src: "/images/blog/pier-bowl-vs-talega.jpg",
    alt: "Aerial view of a San Clemente golf course with the Pacific Ocean beyond",
  },
  "post:talega-hoa-dues-mello-roos-what-they-cover": {
    src: "/images/blog/talega-hoa-dues-mello-roos-what-they-cover.jpg",
    alt: "Entrance to the Talega Swim & Athletic Club with a stone archway, tile roof and iron gates",
  },
  "post:sea-summit-azure-aqua-sapphire-indigo-compared": {
    src: "/images/blog/sea-summit-azure-aqua-sapphire-indigo-compared.jpg",
    alt: "Aerial view of a community pool, spa and Spanish-style cabanas with blue umbrellas beside hillside homes",
  },
  "food:seafood-sunset": {
    src: "/images/food/seafood-sunset.jpg",
    alt: "Aerial view of the San Clemente Pier restaurants with blue umbrella decks over the sand and surf",
  },
  "hood:rancho-san-clemente": {
    src: "/images/neighborhoods/rancho-san-clemente.jpg",
    alt: "Aerial view of hillside homes with the Pacific Ocean stretching out below under a bright sky in San Clemente",
  },
  "post:sea-pointe-estates-gated-community-san-clemente": {
    src: "/images/blog/sea-pointe-estates-gated-community-san-clemente.jpg",
    alt: "Aerial view of a community clubhouse, pool and tennis courts among hillside homes",
  },
  "post:how-to-choose-a-san-clemente-beach": {
    src: "/images/blog/how-to-choose-a-san-clemente-beach.jpg",
    alt: "Aerial view of a wide sandy beach with thatched palapa umbrellas, two volleyball nets, railroad tracks along the back of the beach and people walking and wading at the water's edge",
  },
  "post:san-clemente-beach-trail-guide": {
    src: "/images/blog/san-clemente-beach-trail-guide.jpg",
    alt: "Aerial view of waves washing up a sandy beach beside railroad tracks, with a pedestrian bridge, a lifeguard truck, a small shelter and a parking lot beside the bluff",
  },
  "post:san-clemente-vs-dana-point-vs-san-juan-capistrano": {
    src: "/images/blog/san-clemente-vs-dana-point-vs-san-juan-capistrano.jpg",
    alt: "View from a hillside over homes toward a small harbor with two breakwaters, a sandy beach and a headland, with a low island on the horizon (Dana Point)",
  },
  "page:neighborhoods": {
    src: "/images/neighborhoods/hub-sunset-coast.jpg",
    alt: "Sunset over the Pacific Ocean beside oceanfront buildings with red tile roofs and palm trees in San Clemente",
  },
  "post:new-to-san-clemente-first-30-days-water-trash-electric-gas-parking-permits-dog-license-dmv-voting-library-city-council-alerts": {
    src: "/images/blog/new-to-san-clemente-first-30-days-water-trash-electric-gas-parking-permits-dog-license-dmv-voting-library-city-council-alerts.jpg",
    alt: "Single-story tile-roof home with a brick entry steps and lawn, with hills and the ocean in the distance",
  },
  "post:san-clemente-vs-newport-beach-vs-laguna-beach-vs-dana-point-housing-mix-home-values-rents-beaches-parking-short-term-rentals-coastal-rules": {
    src: "/images/blog/san-clemente-vs-newport-beach-vs-laguna-beach-vs-dana-point-housing-mix-home-values-rents-beaches-parking-short-term-rentals-coastal-rules.jpg",
    alt: "Aerial view of coastal homes and a cul-de-sac with the ocean beyond",
  },
  "post:san-clemente-trash-recycling-bulky-pickup-hazardous-waste-christmas-trees-street-sweeping-guide": {
    src: "/images/blog/san-clemente-trash-recycling-bulky-pickup-hazardous-waste-christmas-trees-street-sweeping-guide.jpg",
    alt: "Aerial view of a residential street with homes, palm trees, driveways and the ocean at sunset",
  },
  "post:san-clemente-vs-mission-viejo-vs-aliso-viejo-housing-mix-home-values-hoa-lake-assessments-mello-roos-transit": {
    src: "/images/blog/san-clemente-vs-mission-viejo-vs-aliso-viejo-housing-mix-home-values-hoa-lake-assessments-mello-roos-transit.jpg",
    alt: "Aerial view of a golf fairway and cart path beside hillside homes",
  },
  "post:san-clemente-vs-costa-mesa-vs-laguna-niguel-population-housing-mix-home-values-rents-parks-commute-property-tax": {
    src: "/images/blog/san-clemente-vs-costa-mesa-vs-laguna-niguel-population-housing-mix-home-values-rents-parks-commute-property-tax.jpg",
    alt: "Aerial view of a single-story home with hedges, with a golf course and the ocean in the distance",
  },
  "post:san-clemente-city-recreation-guide-swim-passes-junior-lifeguards-classes-youth-adult-sports-how-to-register": {
    src: "/images/blog/san-clemente-city-recreation-guide-swim-passes-junior-lifeguards-classes-youth-adult-sports-how-to-register.jpg",
    alt: "Community playground with a shade sail, slides and benches beside a row of homes",
  },
  "post:san-clemente-parking-guide-beach-meters-pay-stations-annual-permits-downtown-lots-neighborhood-permit-zones-state-beaches-trolley": {
    src: "/images/blog/san-clemente-parking-guide-beach-meters-pay-stations-annual-permits-downtown-lots-neighborhood-permit-zones-state-beaches-trolley.jpg",
    alt: "A person on a bike carrying a white surfboard rides down a paved road toward a strip of ocean, with green and golden scrub and bare trees on both sides under a blue sky",
  },
  "post:renting-in-san-clemente-2027-rent-index-8-7-percent-rent-cap-security-deposit-notice-rules-rent-vs-buy-math-renter-resources": {
    src: "/images/blog/renting-in-san-clemente-2027-rent-index-8-7-percent-rent-cap-security-deposit-notice-rules-rent-vs-buy-math-renter-resources.jpg",
    alt: "Orange stucco residential building with tile roofs and balconies beside a street lined with palm trees, with a rooftop terrace over a gated garage",
  },
  "post:san-clemente-homeowner-rules-permits-fences-hedges-construction-hours-leaf-blowers-yard-sales-code-compliance-who-to-call": {
    src: "/images/blog/san-clemente-homeowner-rules-permits-fences-hedges-construction-hours-leaf-blowers-yard-sales-code-compliance-who-to-call.jpg",
    alt: "Two-story stucco home with stone trim, a three-car garage and a tile roof, with hills behind it",
  },
  "post:san-clemente-housing-market-2026-year-in-review-home-values-rents-mortgage-rates-fed-early-2027-dates-insurance": {
    src: "/images/blog/san-clemente-housing-market-2026-year-in-review-home-values-rents-mortgage-rates-fed-early-2027-dates-insurance.jpg",
    alt: "Two-story stucco home with a tile roof, a three-car garage and brick-paver driveway at dusk under a pink sky, with palm trees and hills behind",
  },
  "post:san-clemente-housing-market-december-2026-fed-rate-hike-mortgage-rates-winter-buying-selling-timeline": {
    src: "/images/blog/san-clemente-housing-market-december-2026-fed-rate-hike-mortgage-rates-winter-buying-selling-timeline.jpg",
    alt: "Aerial view of a hillside neighborhood with tile and shingle roofs at sunset, with the ocean horizon in the distance",
  },
  "post:san-clemente-beaches-this-winter-sand-seawall-project-storm-prep-king-tides-beach-access": {
    src: "/images/blog/san-clemente-beaches-this-winter-sand-seawall-project-storm-prep-king-tides-beach-access.jpg",
    alt: "Overhead view of teal ocean water meeting wet sand, with beach umbrellas along the shoreline",
  },
  "post:homeowners-insurance-san-clemente-buying-renewal-nonrenewal-fair-plan-escrow-timeline": {
    src: "/images/blog/homeowners-insurance-san-clemente-buying-renewal-nonrenewal-fair-plan-escrow-timeline.jpg",
    alt: "Aerial view of two-story homes with tile roofs, some with solar panels, on a residential street",
  },
  "post:new-california-laws-2027-san-clemente-hoa-adu-solar-landlord-insurance": {
    src: "/images/blog/new-california-laws-2027-san-clemente-hoa-adu-solar-landlord-insurance.jpg",
    alt: "Aerial view of a townhome complex with a community pool and rooftops near the ocean",
  },
  "post:buying-a-san-clemente-townhome-or-condo-budget-report-lender-review-insurance-assessments": {
    src: "/images/blog/buying-a-san-clemente-townhome-or-condo-budget-report-lender-review-insurance-assessments.jpg",
    alt: "Entry sign reading Mira Costa Villas with marigolds in front of gray two-story townhome buildings with balconies and tall chimneys",
  },
  "post:san-clemente-history-walk-ole-hanson-spanish-village-historic-buildings-landmarks": {
    src: "/images/blog/san-clemente-history-walk-ole-hanson-spanish-village-historic-buildings-landmarks.jpg",
    alt: "Aerial of the San Clemente Pier, beach and shoreline",
  },
  "post:buying-a-san-clemente-home-to-remodel-or-rent-permits-short-term-rental-rules-hoa-approval-property-tax": {
    src: "/images/blog/buying-a-san-clemente-home-to-remodel-or-rent-permits-short-term-rental-rules-hoa-approval-property-tax.jpg",
    alt: "Rear of a two-story home at dusk with lit windows, a brick patio with a fire pit, a wood deck with an umbrella and a lawn under a pink and orange sky",
  },
  "post:san-clemente-sunsets-when-the-sun-sets-each-month-beach-park-hours-after-dark-winter-dates": {
    src: "/images/blog/san-clemente-sunsets-when-the-sun-sets-each-month-beach-park-hours-after-dark-winter-dates.jpg",
    alt: "Golden-hour view along a wide sandy beach with a pier in the distance, railroad tracks beside the bluff, a lifeguard tower and a few people near the surf",
  },
  "post:san-clemente-housing-market-update-november-2026-mortgage-rates-jumbo-loans-monthly-payment": {
    src: "/images/blog/san-clemente-housing-market-update-november-2026-mortgage-rates-jumbo-loans-monthly-payment.jpg",
    alt: "Single-story home with a tile roof, large sliding glass doors, a spa on a deck and a lawn, with hillside homes behind and white clouds in a blue sky",
  },
  "post:san-clemente-housing-market-update-october-2026": {
    src: "/images/blog/san-clemente-housing-market-update-october-2026.jpg",
    alt: "Aerial view of tile-roof homes along curving streets with hills behind at dusk in San Clemente",
  },
  "page:lifestyle": {
    src: "/images/pages/lifestyle.jpg",
    alt: "Aerial view of the San Clemente Pier, beach and shoreline",
  },
  "page:blog": {
    src: "/images/pages/blog.jpg",
    alt: "Tile-roof homes on a quiet San Clemente street at golden hour",
  },
  "page:home-value": {
    src: "/images/pages/home-value.jpg",
    alt: "Single-story tile-roof home with a lawn and palm trees on a corner lot in San Clemente",
  },
  "food:coffee": {
    src: "/images/food/coffee.jpg",
    alt: "Cups of latte with heart-shaped latte art on saucers on a wooden table beside potted plants",
  },
  "food:brunch": {
    src: "/images/food/brunch.jpg",
    alt: "Brunch table spread with waffles topped with berries, avocado toast with fried eggs, orange juice and coffee",
  },
  "food:dinner": {
    src: "/images/food/dinner.jpg",
    alt: "Long dinner table set with white plates, napkins, glassware and lit candles",
  },
  "post:san-clemente-halloween-events-2026": {
    src: "/images/blog/san-clemente-halloween-events-2026.jpg",
    alt: "Giant jack-o-lantern pumpkin beside large purple BIG JACK letters and hay bales at the Outlets at San Clemente",
  },
  "post:san-clemente-christmas-lights-holiday-events-2026": {
    src: "/images/blog/san-clemente-christmas-lights-holiday-events-2026.jpg",
    alt: "Lit Christmas tree decorated with shells and ornaments on a beach at sunset",
  },
  "post:forster-ranch-tracts-reserves-cantomar-naples-compared": {
    src: "/images/blog/forster-ranch-tracts-reserves-cantomar-naples-compared.jpg",
    alt: "Forster Highlands Neighborhood Park sign beside a playground and lawn in Forster Ranch, San Clemente",
  },
  "post:san-clemente-thanksgiving-2026-turkey-trots-dinner-giving-back": {
    src: "/images/blog/san-clemente-thanksgiving-2026-turkey-trots-dinner-giving-back.jpg",
    alt: "Orange and white pumpkins and wheat stalks in a wicker basket, an autumn harvest display",
  },
  "post:shorecliffs-beach-club-neighborhood-guide": {
    src: "/images/neighborhoods/shorecliffs-ocean-view-homes.jpg",
    alt: "Aerial view of ocean-view homes and a private community in Shorecliffs, San Clemente",
  },
  "hood:talega": {
    src: "/images/neighborhoods/talega.jpg",
    alt: "Aerial view of a row of two-story homes in Talega, San Clemente, with a golf course and rolling hills behind",
  },
  "post:selling-a-house-in-san-clemente-pricing-costs-taxes-disclosures": {
    src: "/images/blog/selling-a-house-in-san-clemente-pricing-costs-taxes-disclosures.jpg",
    alt: "Two-story home with a tile roof, wood-toned garage doors, a brick-paver driveway and tall palm trees, with green hills behind",
  },
  "post:new-restaurants-in-san-clemente-2026-whats-open-and-whats-coming": {
    src: "/images/blog/new-restaurants-in-san-clemente-2026-whats-open-and-whats-coming.jpg",
    alt: "Restaurant deck with blue umbrellas and outdoor tables above the surf near the San Clemente pier",
  },
  "post:buying-a-san-clemente-home-with-an-adu-city-rules-what-to-check": {
    src: "/images/blog/buying-a-san-clemente-home-with-an-adu-city-rules-what-to-check.jpg",
    alt: "Aerial view of a single-story home with a terracotta tile roof, solar panels, a two-car garage and a landscaped yard, with the ocean on the horizon",
  },
  "post:miramar-food-hall-san-clemente-vendors-hours-what-to-know": {
    src: "/images/blog/miramar-food-hall-san-clemente-vendors-hours-what-to-know.jpg",
    alt: "Miramar Food Hall: a white Spanish-style building with a red tile roof, blue awnings and a Food Hall sign on a sunny street corner",
  },
  "post:buying-a-coastal-home-in-san-clemente-bluff-flood-tsunami-coastal-zone-checks": {
    src: "/images/blog/buying-a-coastal-home-in-san-clemente-bluff-flood-tsunami-coastal-zone-checks.jpg",
    alt: "Aerial view of large homes with terraced gardens and pools on a green, tree-covered bluff above a sandy beach, with a city skyline in the distance",
  },
  "post:dog-friendly-san-clemente-dog-park-beach-rules-trails-moving-with-a-dog": {
    src: "/images/blog/dog-friendly-san-clemente-dog-park-beach-rules-trails-moving-with-a-dog.jpg",
    alt: "A City park with large shade trees, a walking path and a children's playground in the background",
  },
  "post:mello-roos-in-san-clemente-explained-how-to-find-it-what-to-ask-before-you-buy": {
    src: "/images/blog/mello-roos-in-san-clemente-explained-how-to-find-it-what-to-ask-before-you-buy.jpg",
    alt: "Aerial view of rows of two-story homes with solar panels on the roofs, with open hillside behind",
  },
  "post:san-clemente-parks-guide-every-city-park-amenities-rules-how-to-reserve": {
    src: "/images/blog/san-clemente-parks-guide-every-city-park-amenities-rules-how-to-reserve.jpg",
    alt: "Aerial view of a park with two playgrounds, picnic tables and a lawn",
  },
  "post:commuting-from-san-clemente-surfliner-metrolink-octa-i-5-how-to-test-your-commute": {
    src: "/images/blog/commuting-from-san-clemente-surfliner-metrolink-octa-i-5-how-to-test-your-commute.jpg",
    alt: "A passenger train approaches a weathered sign reading San Clemente beside the tracks, with tall palm trees and a fenced bike rack nearby",
  },
  "post:winter-at-the-beach-san-clemente-gray-whales-king-tides-water-safety": {
    src: "/images/blog/winter-at-the-beach-san-clemente-gray-whales-king-tides-water-safety.jpg",
    alt: "A San Clemente Pier welcome sign listing the pier rules, beside a railing with the ocean and surf and a few surfers in the water beyond",
  },
  "post:moving-from-a-san-clemente-home-at-55-prop-19-capital-gains-hoa-age-rules-financing": {
    src: "/images/blog/moving-from-a-san-clemente-home-at-55-prop-19-capital-gains-hoa-age-rules-financing.jpg",
    alt: "Aerial view at golden hour of tile-roof homes along a curving residential street, with hills in the background",
  },
  "post:san-clemente-pier-guide-hours-fishing-license-lobster-season-parking-history": {
    src: "/images/blog/san-clemente-pier-guide-hours-fishing-license-lobster-season-parking-history.jpg",
    alt: "Long wooden pier with two small buildings extending into blue-green water, with a sandy beach, a scrub-covered bluff and a headland in the distance",
  },
  "post:san-clemente-in-december-2026-events-yellow-line-trolley-trestles-state-beach-winter-days": {
    src: "/images/blog/san-clemente-in-december-2026-events-yellow-line-trolley-trestles-state-beach-winter-days.jpg",
    alt: "Long lines of waves breaking along a quiet beach with dune grass and shrubs in the foreground under a pale blue sky",
  },
  "post:buying-or-selling-a-san-clemente-home-with-solar-panels-net-billing-lease-ppa-property-tax-hoa": {
    src: "/images/blog/buying-or-selling-a-san-clemente-home-with-solar-panels-net-billing-lease-ppa-property-tax-hoa.jpg",
    alt: "Rear of a large home with a gray tile roof and solar panels, a covered outdoor kitchen pavilion, patio seating and a pool under a blue sky",
  },
  "post:san-clemente-hoa-guide-documents-reserves-assessments-lender-review": {
    src: "/images/blog/san-clemente-hoa-guide-documents-reserves-assessments-lender-review.jpg",
    alt: "Aerial view of a community clubhouse, lap pool and two tennis courts among hillside homes",
  },
  "post:casa-romantica-cultural-center-and-gardens-guide-hours-admission-history": {
    src: "/images/blog/casa-romantica-cultural-center-and-gardens-guide-hours-admission-history.jpg",
    alt: "Aerial of the San Clemente Pier, beach and shoreline",
  },
  "post:property-taxes-and-insurance-on-a-2-million-san-clemente-home": {
    src: "/images/blog/property-taxes-and-insurance-on-a-2-million-san-clemente-home.jpg",
    alt: "Aerial view at dusk of a winding residential street lined with tile-roof homes, pools and palm trees, with lit windows and brown hills behind",
  },
  "post:san-clemente-veterans-day-2026-park-semper-fi-marine-corps-birthday": {
    src: "/images/blog/san-clemente-veterans-day-2026-park-semper-fi-marine-corps-birthday.jpg",
    alt: "Four Marines in dress uniform stand at attention with rifles beside a stone memorial wall, next to a bronze statue of a saluting Marine on a granite base with the Marine Corps emblem",
  },
  "post:whats-being-built-in-san-clemente-hotels-housing-projects": {
    src: "/images/blog/whats-being-built-in-san-clemente-hotels-housing-projects.jpg",
    alt: "Aerial view of a coastal neighborhood of houses, palm trees and streets at sunset, with the ocean and a glowing orange sky beyond",
  },
  "post:san-clemente-2028-olympics-lower-trestles-surfing": {
    src: "/images/blog/san-clemente-2028-olympics-lower-trestles-surfing.jpg",
    alt: "Surfer in a yellow competition jersey carving off the top of a green wave with a plume of spray behind",
  },
};

// Extra photos shown in a strip on a neighborhood page, keyed by neighborhood slug.
export const galleries: Record<string, Img[]> = {
  "forster-ranch": [
    { src: "/images/neighborhoods/forster-ranch-highlands-park.jpg", alt: "Forster Highlands Neighborhood Park sign beside a playground and lawn in Forster Ranch, San Clemente" },
  ],
  talega: [
    { src: "/images/neighborhoods/talega-hillside-homes.jpg", alt: "Aerial view of two-story homes with solar panels and open hillside behind in Talega, San Clemente" },
    { src: "/images/neighborhoods/talega-swim-athletic-club.jpg", alt: "Entrance to the Talega Swim & Athletic Club with a stone archway and tile roof" },
  ],
  shorecliffs: [
    { src: "/images/neighborhoods/shorecliffs-coastline.jpg", alt: "Aerial view of coastal homes above the shoreline and beach in Shorecliffs, San Clemente" },
    { src: "/images/neighborhoods/shorecliffs-ocean-deck.jpg", alt: "Deck with outdoor seating and a pool overlooking the Pacific Ocean and beach in Shorecliffs" },
  ],
};

export const imageFor = (key: string): Img | undefined => images[key];
