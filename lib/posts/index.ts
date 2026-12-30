import { post as parkingGuide } from "./parking-guide";
import { post as rentGuide } from "./renting-guide";
import { post as homeRules } from "./homeowner-rules-permits";
import { post as yearReview } from "./market-2026-year-in-review";
import { post as vsMv } from "./vs-mission-viejo-aliso-viejo";
import { post as vsCm } from "./vs-costa-mesa-laguna-niguel";
import { post as cityRec } from "./city-recreation-guide";
import { post as marketDecember } from "./market-update-december";
import { post as sandStorm } from "./beach-sand-seawall-storm-guide";
import { post as insuranceRenewal } from "./insurance-renewal-buying";
import { post as newLaws2027 } from "./new-laws-2027";
import { post as condoGuide } from "./condo-guide";
import { post as historyWalk } from "./history-walk";
import { post as remodelRental } from "./remodel-rental-guide";
import { post as sunsetGuide } from "./sunset-guide";
import { post as marketNovember } from "./market-update-november";
import { post as decemberGuide } from "./december-guide";
import { post as solarGuide } from "./solar-guide";
import { post as casaGuide } from "./casa-romantica-guide";
import { post as hoaGuide } from "./hoa-guide";
import { post as pierGuide } from "./pier-guide";
import { post as prop19 } from "./prop-19-55-plus";
import { post as winterBeach } from "./winter-at-the-beach";
import { post as commutingGuide } from "./commuting-guide";
import { post as parksGuide } from "./parks-guide";
import { post as melloRoos } from "./mello-roos-explained";
import { post as dogFriendly } from "./dog-friendly-san-clemente";
import { post as coastalChecks } from "./coastal-home-checks";
import { post as marketUpdate } from "./market-update";
import { post as seaSummitTracts } from "./sea-summit-tracts";
import { post as talegaHoa } from "./talega-hoa-mello-roos";
import { post as shorecliffsClub } from "./shorecliffs-beach-club";
import { post as selling } from "./selling-guide";
import { post as newRestaurants } from "./new-restaurants-2026";
import { post as adu } from "./adu-buying-guide";
import { post as miramar } from "./miramar-food-hall";
import { post as propertyTaxes } from "./property-taxes-insurance-2m-home";
import { post as veterans } from "./veterans-day-2026";
import { post as whatsBuilt } from "./whats-being-built-in-san-clemente";
import { post as olympics } from "./san-clemente-2028-olympics-lower-trestles-surfing";
import { post as thanksgiving } from "./thanksgiving-in-san-clemente-2026";
import { post as christmas } from "./christmas-lights-holiday-events-2026";
import { post as forsterTracts } from "./forster-ranch-tracts";
import { post as halloween } from "./halloween-events-2026";
import { post as seaPointe } from "./sea-pointe-estates";
import { post as peerCities } from "./peer-cities";
import { post as trashGuide } from "./trash-recycling-guide";
import { post as vsNlb } from "./vs-newport-laguna-beach-dana-point";
import { post as newRes } from "./new-resident-checklist";
import { post as moving } from "./moving";
import { post as buying } from "./buying";
import { post as pierBowlVsTalega } from "./pier-bowl-vs-talega";
import { post as beachTrail } from "./beach-trail";
import { post as pickABeach } from "./pick-a-beach";
import type { Post } from "./types";

export type { Post, Block } from "./types";

// Newest first. Posts share dates, so array order breaks ties: add new posts at the front.
export const posts: Post[] = [parkingGuide, rentGuide, homeRules, yearReview, newRes, vsNlb, trashGuide, vsMv, vsCm, cityRec, marketDecember, sandStorm, insuranceRenewal, newLaws2027, condoGuide, historyWalk, remodelRental, sunsetGuide, marketNovember, decemberGuide, solarGuide, casaGuide, hoaGuide, pierGuide, prop19, winterBeach, commutingGuide, parksGuide, melloRoos, dogFriendly, coastalChecks, selling, newRestaurants, adu, miramar, propertyTaxes, veterans, whatsBuilt, olympics, thanksgiving, christmas, forsterTracts, halloween, seaPointe, shorecliffsClub, talegaHoa, seaSummitTracts, marketUpdate, peerCities, moving, buying, pierBowlVsTalega, beachTrail, pickABeach];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
