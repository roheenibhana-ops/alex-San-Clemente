import Link from "next/link";
import { imageFor } from "@/lib/images";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import CardImage from "@/components/CardImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { posts as allPosts } from "@/lib/posts";
import DataTable from "@/components/DataTable";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/lib/site";

const fmt = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const PAGE_SIZE = 6;
export const sortedPosts = [...allPosts].sort((a, b) => b.date.localeCompare(a.date));
export const totalPages = Math.ceil(sortedPosts.length / PAGE_SIZE);
const href = (n: number) => (n === 1 ? "/blog" : `/blog/page/${n}`);

export default function BlogIndex({ page }: { page: number }) {
  const posts = sortedPosts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <>
      <Header />
      <main>
        <section className={`page-hero ${imageFor("page:blog") ? "has-img" : ""}`}>
          {imageFor("page:blog") && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="page-hero-img" src={imageFor("page:blog")!.src} alt={imageFor("page:blog")!.alt} width={1600} height={1000} fetchPriority="high" />
          )}
          <Reveal>
            <Breadcrumbs trail={page === 1 ? [{ label: "Blog", href: "/blog" }] : [{ label: "Blog", href: "/blog" }, { label: `Page ${page}`, href: href(page) }]} />
            <p className="eyebrow">Local guides, events &amp; real estate</p>
            <h1>{page === 1 ? "The San Clemente Blog" : `The San Clemente Blog, Page ${page}`}</h1>
            <p className="lede">Local events, neighborhood guides, market updates and buying advice from Alex Yu. Real numbers, plain English.</p>
          </Reveal>
        </section>
        <section className="section">
          <div className="post-grid">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 70}>
                <Link href={`/blog/${p.slug}`} className="post-card">
                  <CardImage k={`post:${p.slug}`} />
                  <span className="tile-tag">{p.category}</span>
                  <h2>{p.title}</h2>
                  <p>{p.excerpt}</p>
                  <span className="meta">{fmt(p.date)}</span>
                </Link>
              </Reveal>
            ))}
          </div>
          {totalPages > 1 && (
            <nav className="pager" aria-label="Blog pages">
              {page > 1 ? <Link href={href(page - 1)} rel="prev">&larr; Newer</Link> : <span className="off">&larr; Newer</span>}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) =>
                n === page ? (
                  <span key={n} className="cur" aria-current="page">{n}</span>
                ) : (
                  <Link key={n} href={href(n)} aria-label={`Page ${n}`}>{n}</Link>
                ),
              )}
              {page < totalPages ? <Link href={href(page + 1)} rel="next">Older &rarr;</Link> : <span className="off">Older &rarr;</span>}
            </nav>
          )}
        </section>
        {page === 1 && (
        <section className="section tint prose">
          <Reveal>
            <h2>What can you find on the San Clemente blog?</h2>
            <p>
              Every post is written for people who live in, are moving to, or are thinking about buying or selling in San Clemente. You will
              find local events and seasonal guides alongside neighborhood deep dives and market updates, with real numbers, sources
              and plain English, linked to the neighborhood and lifestyle guides that go deeper.
            </p>
            <DataTable
              caption="Start with the topic that fits you"
              head={["If you're...", "Start here", "What it covers"]}
              rows={[
                ["Visiting Casa Romantica", "[Casa Romantica guide](/blog/casa-romantica-cultural-center-and-gardens-guide-hours-admission-history)", "Hours, admission, the house's history, gardens, programs, rentals and the slope repair"],
                ["Planning December events and winter beach days", "[San Clemente in December 2026](/blog/san-clemente-in-december-2026-events-yellow-line-trolley-trestles-state-beach-winter-days)", "Dated Casa Romantica and Pier events, the new Yellow Line trolley, street sweeping, Trestles access and State Beach camping"],
                ["Planning to remodel or rent out a home", "[Remodel and short-term rental rules](/blog/buying-a-san-clemente-home-to-remodel-or-rent-permits-short-term-rental-rules-hoa-approval-property-tax)", "City permits, Planning and Coastal review, fees and deadlines, short-term rental zoning and license, HOA rules, property tax and loans"],
                ["Buying or selling a home with solar panels", "[Solar panels guide](/blog/buying-or-selling-a-san-clemente-home-with-solar-panels-net-billing-lease-ppa-property-tax-hoa)", "SDG&E net billing and NEM transfer, owned vs leased vs PPA, lender rules, the property tax exclusion, HOA law and City permits"],
                ["Learning the town's history", "[San Clemente history walk](/blog/san-clemente-history-walk-ole-hanson-spanish-village-historic-buildings-landmarks)", "Ole Hanson's 1925 founding, the Spanish-style buildings you can see today, what is open to visit and how preservation works"],
                ["Planning a sunset visit", "[San Clemente sunsets](/blog/san-clemente-sunsets-when-the-sun-sets-each-month-beach-park-hours-after-dark-winter-dates)", "Sunset times by month through 2027, beach, pier, trail and park hours, parking and rules after dark"],
                ["Homeowners insurance when you buy or renew", "[Insurance timeline guide](/blog/homeowners-insurance-san-clemente-buying-renewal-nonrenewal-fair-plan-escrow-timeline)", "Quotes in the first week of escrow, rebuilding-cost limits, the 45-day and 75-day renewal notices, wildfire scores, the FAIR Plan and the Closing Disclosure"],
                ["New California laws for 2027", "[2027 laws guide](/blog/new-california-laws-2027-san-clemente-hoa-adu-solar-landlord-insurance)", "HOA air conditioning, heat pump and window rules, two detached ADUs, the solar tax exclusion sunset, landlord pet policies and insurance, with dates"],
                ["Buying a townhome or condo", "[Townhome and condo buying guide](/blog/buying-a-san-clemente-townhome-or-condo-budget-report-lender-review-insurance-assessments)", "The HOA budget report line by line, lender project tests, master and unit insurance, earthquake assessments, balcony inspections and rental limits"],
                ["Buying into an HOA", "[San Clemente HOA guide](/blog/san-clemente-hoa-guide-documents-reserves-assessments-lender-review)", "The resale package, reserves and percent funded, assessment limits, fines and how lenders review an association"],
                ["Visiting or fishing the pier", "[San Clemente Pier guide](/blog/san-clemente-pier-guide-hours-fishing-license-lobster-season-parking-history)", "Hours, the posted rules, fishing without a license, lobster season, parking and the pier's history"],
                ["Selling a long-held home and moving (Prop 19)", "[Moving or downsizing at 55 and older](/blog/moving-from-a-san-clemente-home-at-55-prop-19-capital-gains-hoa-age-rules-financing)", "Prop 19 base year transfer, the claim form, capital gains, 55+ HOA rules and financing basics"],
                ["The market and rates in December", "[December 2026 market update](/blog/san-clemente-housing-market-december-2026-fed-rate-hike-mortgage-rates-winter-buying-selling-timeline)", "The Fed's December 9 rate increase, 7.23% mortgages, payment math, the property tax calendar and winter buyer and seller timelines"],
                ["Parking at the beach and downtown", "[Parking guide](/blog/san-clemente-parking-guide-beach-meters-pay-stations-annual-permits-downtown-lots-neighborhood-permit-zones-state-beaches-trolley)", "Beach meter rates and hours, pay stations and the app, annual permits, downtown 3-hour and all-day lots, permit zones, State Beach fees and the free trolley"],
                ["Renting in San Clemente in 2027", "[Renting guide](/blog/renting-in-san-clemente-2027-rent-index-8-7-percent-rent-cap-security-deposit-notice-rules-rent-vs-buy-math-renter-resources)", "Zillow and Census rents, the 8.7% rent cap, deposit and notice rules, a sourced rent versus buy comparison and renter resources"],
                ["Rules and permits at your home", "[Homeowner rules and permits](/blog/san-clemente-homeowner-rules-permits-fences-hedges-construction-hours-leaf-blowers-yard-sales-code-compliance-who-to-call)", "What needs a permit, fence and hedge heights, construction and leaf blower hours, parkway duties, yard sale signs and who to call"],
                ["The 2026 market in review and early 2027 dates", "[2026 year in review](/blog/san-clemente-housing-market-2026-year-in-review-home-values-rents-mortgage-rates-fed-early-2027-dates-insurance)", "Zillow values and rents versus Orange County, the 2026 rate and Fed path, the state's November report, and tax and insurance dates"],
                ["Just moved to San Clemente", "[New to San Clemente: first 30 days checklist](/blog/new-to-san-clemente-first-30-days-water-trash-electric-gas-parking-permits-dog-license-dmv-voting-library-city-council-alerts)", "Water, trash, power and gas, parking permits, dog license, DMV, voting, library and alerts, with phone numbers."],
                ["Comparing San Clemente with Newport Beach, Laguna Beach and Dana Point", "[San Clemente vs Newport Beach, Laguna Beach and Dana Point](/blog/san-clemente-vs-newport-beach-vs-laguna-beach-vs-dana-point-housing-mix-home-values-rents-beaches-parking-short-term-rentals-coastal-rules)", "Housing mix, values, rents, beaches and parking, short-term rental and coastal rules for four coastal cities."],
                ["Setting up trash, recycling and street sweeping", "[Trash, bulky pickup and sweeping guide](/blog/san-clemente-trash-recycling-bulky-pickup-hazardous-waste-christmas-trees-street-sweeping-guide)", "CR&R rates, cart rules and fines, free bulky pickups, hazardous waste, Christmas trees and sweeping groups."],
                ["Comparing San Clemente with Mission Viejo and Aliso Viejo", "[San Clemente vs Mission Viejo vs Aliso Viejo](/blog/san-clemente-vs-mission-viejo-vs-aliso-viejo-housing-mix-home-values-hoa-lake-assessments-mello-roos-transit)", "Housing mix, values, master HOAs and lake fees, Mello-Roos and transit for three Orange County cities."],
                ["Comparing San Clemente with Costa Mesa and Laguna Niguel", "[San Clemente vs Costa Mesa vs Laguna Niguel](/blog/san-clemente-vs-costa-mesa-vs-laguna-niguel-population-housing-mix-home-values-rents-parks-commute-property-tax)", "State housing data, Zillow value and rent indexes, parks, transit and property tax for three Orange County cities."],
                ["City pools, swim passes, Junior Lifeguards and sports", "[City recreation guide](/blog/san-clemente-city-recreation-guide-swim-passes-junior-lifeguards-classes-youth-adult-sports-how-to-register)", "Beach Club and Aquatics Center fees and passes, learn-to-swim, Junior Lifeguards, youth and adult sports, rentals and how to register."],
                ["Winter storms, king tides and the beach sand project", "[Winter beach, sand and storm guide](/blog/san-clemente-beaches-this-winter-sand-seawall-project-storm-prep-king-tides-beach-access)", "The approved 690,000 cubic yard sand and seawall project, free sandbag sites, king tide dates, Surf Beach parking and rail closures"],
                ["Planning a winter beach day or a whale trip", "[Winter at the beach](/blog/winter-at-the-beach-san-clemente-gray-whales-king-tides-water-safety)", "Gray whale season, king tide dates, the 72-hour rain rule, lifeguard hours and water safety"],
                ["Weighing a commute before you buy", "[Commuting from San Clemente](/blog/commuting-from-san-clemente-surfliner-metrolink-octa-i-5-how-to-test-your-commute)", "Surfliner and Metrolink schedules, station parking, OCTA buses, the I-5 plan and how to test your commute"],
                ["Finding a park, court or field", "[San Clemente parks guide](/blog/san-clemente-parks-guide-every-city-park-amenities-rules-how-to-reserve)", "Every City park, court maintenance windows, rental fees, field rules and projects to watch"],
                ["Reading a Mello-Roos tax before you buy", "[Mello-Roos in San Clemente explained](/blog/mello-roos-in-san-clemente-explained-how-to-find-it-what-to-ask-before-you-buy)", "How it works, how to find it on the bill, Talega's district from the school district's reports, and what to ask"],
                ["Moving with a dog or visiting with one", "[Dog-friendly San Clemente](/blog/dog-friendly-san-clemente-dog-park-beach-rules-trails-moving-with-a-dog)", "The dog park, beach and trail rules, licensing, heat and coyote notes, and HOA and rental pet questions"],
                ["Looking at a coastal, bluff or canyon home", "[Buying a coastal home: what to check](/blog/buying-a-coastal-home-in-san-clemente-bluff-flood-tsunami-coastal-zone-checks)", "Flood, tsunami and seismic lookups, coastal permits, disclosures, permit history and insurance gaps"],
                ["Thinking of selling your home", "[Selling a house in San Clemente](/blog/selling-a-house-in-san-clemente-pricing-costs-taxes-disclosures)", "Pricing and timing, what selling costs, taxes, disclosures and a checklist"],
                ["Looking for somewhere new to eat", "[New restaurants in San Clemente, 2026](/blog/new-restaurants-in-san-clemente-2026-whats-open-and-whats-coming)", "What is open and what is coming"],
                ["Buying or building with an ADU", "[Buying a home with an ADU](/blog/buying-a-san-clemente-home-with-an-adu-city-rules-what-to-check)", "City size and rental rules, the state letter, property tax and a checklist"],
                ["Deciding where to eat in North Beach", "[Miramar Food Hall guide](/blog/miramar-food-hall-san-clemente-vendors-hours-what-to-know)", "All 15 vendors, hours, the building's history and a visit plan"],
                ["Budgeting beyond the price", "[Property taxes and insurance on a $2M home](/blog/property-taxes-and-insurance-on-a-2-million-san-clemente-home)", "Tax bills, the supplemental bill, the exemption, FAIR Plan, flood and earthquake"],
                ["Planning for Veterans Day", "[Veterans Day in San Clemente](/blog/san-clemente-veterans-day-2026-park-semper-fi-marine-corps-birthday)", "Park Semper Fi ceremony, nearby events, closures and veteran resources"],
                ["Wondering what is being built nearby", "[What is being built in San Clemente](/blog/whats-being-built-in-san-clemente-hotels-housing-projects)", "Hotels, housing, ADUs, public works and how to check any address"],
                ["Wondering about the 2028 Olympics", "[Olympic surfing at Lower Trestles](/blog/san-clemente-2028-olympics-lower-trestles-surfing)", "Dates, access, tickets, crowds and rental rules"],
                ["Hosting or giving back at Thanksgiving", "[Thanksgiving in San Clemente](/blog/san-clemente-thanksgiving-2026-turkey-trots-dinner-giving-back)", "Turkey trots, dinner leads and where to help"],
                ["Planning the holidays", "[Christmas lights and holiday events](/blog/san-clemente-christmas-lights-holiday-events-2026)", "Santa's Village, light displays, Casa Romantica, and dates to check"],
                ["Looking at Forster Ranch", "[Forster Ranch tracts compared](/blog/forster-ranch-tracts-reserves-cantomar-naples-compared)", "The Reserves, Cantomar, Naples, and what to verify"],
                ["Planning Halloween week", "[Halloween events and trick-or-treating](/blog/san-clemente-halloween-events-2026)", "What is on, what to confirm, and local tips"],
                ["Checking rates and monthly payments", "[Market update, November 2026](/blog/san-clemente-housing-market-update-november-2026-mortgage-rates-jumbo-loans-monthly-payment)", "30-year rate at 7.21%, Orange County October prices, jumbo limits and payment math at a $2.2M price"],
                ["Watching prices", "[Market update, October 2026](/blog/san-clemente-housing-market-update-october-2026)", "Median price, inventory, time to sell, and what it means"],
                ["Comparing coastal cities", "[San Clemente vs. Dana Point vs. San Juan Capistrano](/blog/san-clemente-vs-dana-point-vs-san-juan-capistrano)", "How coastal Orange County markets behave side by side"],
                ["Planning a move", "[Moving to San Clemente](/blog/moving-to-san-clemente-what-to-know)", "Weather, commuting, costs, and a relocation checklist"],
                ["Ready to buy", "[Buying a single-family home](/blog/buying-a-single-family-home-in-san-clemente)", "Budget, offers, inspections, and closing, step by step"],
                ["Choosing an area", "[Pier Bowl vs. Talega](/blog/pier-bowl-vs-talega)", "Two very different ways to live in San Clemente"],
                ["Eyeing Sea Summit", "[Azure, Aqua, Sapphire and Indigo compared](/blog/sea-summit-azure-aqua-sapphire-indigo-compared)", "How the four tracts differ, plus HOA and Mello-Roos"],
                ["Weighing Talega costs", "[Talega HOA dues and Mello-Roos](/blog/talega-hoa-dues-mello-roos-what-they-cover)", "What the layers of cost pay for and what to ask"],
                ["Curious about Shorecliffs", "[The 504-home neighborhood with its own beach club](/blog/shorecliffs-beach-club-neighborhood-guide)", "History, club membership, and the golf club mix-up"],
                ["Considering a gated community", "[Sea Pointe Estates](/blog/sea-pointe-estates-gated-community-san-clemente)", "Guard gate, amenities, HOA dues, and what to verify"],
                ["Love the outdoors", "[Beach trail guide](/blog/san-clemente-beach-trail-guide) and [how to pick a beach](/blog/how-to-choose-a-san-clemente-beach)", "Hours, safety, parking, and where to go"],
              ]}
            />
            <p>
              New to the area? Browse the <Link href="/neighborhoods">neighborhood guides</Link>, the <Link href="/lifestyle">local guides</Link>,
              or request a <Link href="/home-value">free home valuation</Link>. Have a question you&apos;d like answered in a future post?{" "}
              <Link href="/#contact">Ask Alex</Link>.
            </p>
          </Reveal>
        </section>
        )}
      </main>
      <Footer />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "The San Clemente Blog",
          url: `${SITE_URL}${href(page)}`,
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
        }}
      />
    </>
  );
}
