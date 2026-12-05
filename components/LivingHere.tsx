import Link from "next/link";
import { agent } from "@/lib/content";
import { cityMarket } from "@/lib/market";
import { altCities, altBlogs } from "@/lib/altCities";

// Objective "living in San Clemente" summary shown on every post, plus a pointer to Alex's main site
// for readers comparing other Orange County cities. Facts only: no claims about who should live where.
export default function LivingHere() {
  const median = cityMarket.find((r) => r.metric === "Median sale price");
  return (
    <aside className="keep-reading" aria-label="Living in San Clemente at a glance">
      <strong>Living in San Clemente at a glance</strong>
      <ul>
        <li>
          <Link href="/lifestyle/beaches">The coast</Link>
          <span>City beaches, the 2.3-mile Beach Trail and the Pier are on the City&apos;s own pages, and State Parks runs San Clemente State Beach and San Onofre.</span>
        </li>
        <li>
          <Link href="/blog/san-clemente-parks-guide-every-city-park-amenities-rules-how-to-reserve">Parks and sports fields</Link>
          <span>Every City park with its address, amenities and how to reserve.</span>
        </li>
        <li>
          <Link href="/blog/commuting-from-san-clemente-surfliner-metrolink-octa-i-5-how-to-test-your-commute">Getting around</Link>
          <span>Train, bus and the City trolley, and a method for testing your own commute.</span>
        </li>
        <li>
          <Link href="/blog/san-clemente-housing-market-update-november-2026-mortgage-rates-jumbo-loans-monthly-payment">Housing costs</Link>
          <span>
            {median ? `Single-family median ${median.now} (${median.note.split(" vs.")[0].replace(/\s*\(.*$/, "")}). ` : ""}
            Dues, Mello-Roos and taxes differ by neighborhood, so compare them on the <Link href="/neighborhoods">neighborhood pages</Link>.
          </span>
        </li>
        <li>
          <Link href="/blog/san-clemente-history-walk-ole-hanson-spanish-village-historic-buildings-landmarks">Character and history</Link>
          <span>A planned Spanish-style village founded in 1925, with the historic buildings still on Avenida Del Mar.</span>
        </li>
      </ul>
      <p className="fine">
        More from Alex&apos;s blog for comparing cities:{" "}
        {altBlogs.filter((b) => ["costa-mesa", "mission-viejo", "talega"].includes(b.city)).slice(0, 5).map((b, i, arr) => (
          <span key={b.href}>
            <a href={b.href} target="_blank" rel="noopener noreferrer">{b.label.replace(": Alex's guide", "")}</a>
            {i < arr.length - 1 ? "; " : "."}
          </span>
        ))}
      </p>
      <p className="fine">
        Comparing San Clemente with other Orange County cities? Alex covers all of Orange County on his main site, including{" "}
        {altCities.map((c, i) => (
          <span key={c.slug}>
            <a href={c.href} target="_blank" rel="noopener noreferrer">{c.name}</a>
            {i < altCities.length - 1 ? (i === altCities.length - 2 ? ", and " : ", ") : ""}
          </span>
        ))}
        : <a href={agent.mainSite} target="_blank" rel="noopener noreferrer">besthomesorangecounty.com</a>.
      </p>
    </aside>
  );
}
