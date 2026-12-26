"use client";
import { SITE_ORIGIN } from "@/lib/site-metadata";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@ui-sdk/react/select";

const activities = [
  ["a flexible discovery based on my interests", "Choose my own starting point"],
  ["local music and record shops", "Local music & record shops"],
  ["street art, galleries, and murals", "Art, galleries & murals"],
  ["food and neighborhood cafes", "Food & neighborhood cafes"],
  ["comic shops, toys, and collectibles", "Comics, toys & collectibles"],
  ["parks and photography", "Parks & photography"],
  ["nature, bushcraft, reuse and community gardens", "Nature, bushcraft & alternative living"],
  ["a show or live music", "Live music"],
  ["a low-sensory or quiet experience", "Quiet / low-sensory experience"],
];

const questTemplates = [
  ["community-playtest", "Host a DUET playtest", "Create an independent tabletop or digital playtest gathering: a welcoming venue, beginner teaching, accessible alternatives, opt-in feedback, and a free exit. Use https://duet.loptrlab.com/break/community-host-kit.html and distinguish community events from GameXcel recruitment."],
  ["romanstacy-illustrated", "Romantasy Illustrated · art & book club", "Design an independent book-club-style art gathering around NOT A TOY and the existing fantasy-romance magazine Romantasy Illustrated (https://www.romantasyillustrated.com/themagazine), which covered the Moonbloom tour. Include illustrated storytelling, original zines, optional sketching, and discussion. Do not imply the magazine organizes or endorses the gathering. Include a DUET playtest or creative activity, a concert meetup if desired, and an at-home alternative. No artist attendance or endorsement implied."],
  ["concert-meetup", "Let’s go to the concert", "Plan an opt-in public meetup before or after a verified concert. Include official ticket and access links, a public meeting place, transit, a budget, independent travel options and a no-ticket alternative. Never imply group tickets or artist access."],
  ["international-concert", "Accessible international concert travel", "Plan a cross-border concert journey with verified entry, airport and airline assistance, accessible venue and ticketing, rest, a safe return, an all-in budget and a free at-home alternative. Use official sources and confirm essential access in writing before non-refundable commitments."],
  ["none", "Create your own adventure", "Build an original adventure based on the visitor’s interests, combining optional activities as needed."],
  ["one-way-to-leave", "50 Ways to Leave Another", "Write a branching adventure about one distinct choice to leave. Begin with a verified real-world breadcrumb and provide an equivalent virtual route. Use a deliberate clue to cross into fiction. Give any unfinished detour a clear way back. Let the player leave freely and choose what comes next. Link shops and music as optional discoveries. If Story Finder supplied a source, record its link and distinguish verified material, intentional clues, and reader interpretation. Keep the archive count open until sources are reviewed."],
  ["ovo-wembley", "(OVO) Wembley", "The garden has a second inscription. Follow the optional Wembley branch in The Exit Is Still Free: historical riddles, reconnecting branches, a fair false lead, an optional Yellow Door and an unrestricted exit. Use public sources; no physical scavenger hunt or unofficial artist claims."],
  ["communication-first", "Communication-first city adventure", "Create an optional city or at-home route that works without spoken communication. Offer typed or AAC-friendly interactions, written booking and instructions, self-guided or relaxed activities, quiet breaks if requested, accessible transit and a free exit. Do not assume sensory preferences, diagnosis, capacity or accompaniment. Verify venue-specific access and use only necessary practical preferences."],
  ["wild-web", "Find Leah — The Wild Web", "Explore public creator resources, seasonal observation, herbal folklore, bushcraft, permaculture, reuse, community food and independent enterprises. Include a free at-home equivalent, no collecting or consuming unidentified plants, and no private whereabouts or implied collaboration. Creator discovery: https://ko-fi.com/s/9d5d7ff1bb. Wembley guide: " + SITE_ORIGIN + "/adventure/find-leah/."],
];

export default function AdventureBuilder() {
  const [artist, setArtist] = useState("");
  const [location, setLocation] = useState("");
  const [interests, setInterests] = useState("");
  const [activity, setActivity] = useState(activities[0][0]);
  const [template, setTemplate] = useState("none");
  const [budget, setBudget] = useState("free or low-cost");
  const [company, setCompany] = useState("solo or open invitation");
  const [accessNeeds, setAccessNeeds] = useState("");
  const [copied, setCopied] = useState(false);
  useEffect(() => { const query = new URLSearchParams(window.location.search); const chosen = query.get("template"); if (questTemplates.some(([value]) => value === chosen) && chosen) setTemplate(chosen); const inspiration = query.get("artist"); if (inspiration) setArtist(inspiration); if (chosen === "international-concert") { const route = query.get("location"); if (route) setLocation(route); } }, []);
  const sidekickMessage = copied ? "QUEST DATA STOLEN. GO MAKE TROUBLE." : (artist || location || interests || template !== "none") ? "SIGNAL LOCKED. LET’S FIND SOMETHING WEIRD." : "WHAT’S THE PLAN, HUMAN? GIVE ME A PLACE OR A FEELING.";
  const selectedTemplate = questTemplates.find(([value]) => value === template) ?? questTemplates.find(([value]) => value === "none")!;
  const [eventName, setEventName] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventPlace, setEventPlace] = useState("");
  const hosting = ["community-playtest","romanstacy-illustrated","concert-meetup"].includes(template);
  const invitation = [eventName || selectedTemplate[1], "When: " + (eventTime || "To be agreed"), "Where: " + (eventPlace || "Public accessible venue or online — to be agreed"), "Join us for a welcoming, optional gathering. Beginners welcome. No purchase required; concert admission, if chosen, is separate. Contact the organizer privately to discuss access or RSVP.", "Plan and resources: " + SITE_ORIGIN + "/playtest/#host", "Independent community event; not official artist or GameXcel registration."].join("\n");
  const prompt = [
    "Build an accessible, self-paced PLAY IT FORWARD adventure around curiosity, independent music, art, nature, local culture, creative skills or community. Music and events are optional.",
    "Side Quest template: " + selectedTemplate[1],
    "Template direction: " + selectedTemplate[2],
    "Artist, creator or inspiration: " + (artist || "None selected; follow my interests"),
    "Location: " + (location || "Online or location-flexible"),
    "Interests: " + (interests || "Open-ended creative and local discovery"),
    "Starting point: " + activity,
    "Budget: " + budget,
    "Who might join: " + company,
    ...(hosting ? ["Event title: " + (eventName || selectedTemplate[1]), "Event date and time: " + (eventTime || "To be agreed"), "Public venue or online: " + (eventPlace || "To be agreed")] : []),
    "Accessibility and practical needs: " + (accessNeeds || "Offer accessible alternatives and note details that need verification"),
    "",
    ...(template === "international-concert" ? [
      "International travel checklist: identify departure and destination countries, date and time zone, passport/entry requirements by the traveler’s citizenship without asking for passport numbers, official carrier and airport disability-assistance channels (request in advance), connecting and return travel, accommodations in writing, venue-specific accessible tickets and companion arrangements, step-free or other required transport, quiet/rest options, accessible hotel, insurance and cancellation terms, a full cost ceiling in both currencies, and an alternative if the trip or show changes. Make a confirmed / needs verification / Plan B checklist. Do not recommend non-refundable spending until essential access and eligibility are confirmed. No collection of diagnoses or medical records. Reference the independent Ninth Key example and adapt it to the visitor’s actual artist and destination: " + SITE_ORIGIN + "/field-notes/access-across-borders/.",
    ] : []),
    ...(template === "one-way-to-leave" ? [
      "Provide an Ink outline with named knots for the real starting place, clue, threshold, junction, optional detour and exit. Give each choice a destination. Describe the exit in one sentence and sketch a transit-style map legend for the real route, fictional transfer and optional branch.",
    ] : []),
    "Create a welcoming, achievable plan with optional steps. Suggest relevant local experiences, such as music, record shops, art, food, comics, nature, gardens, reuse shops, independent makers, transit, or a show, when they fit. Provide verified direct artist or creator-support links and practical transport/access information. Check whether written booking, AAC use, self-guided participation and exit/re-entry are supported when relevant; never assume a diagnosis or require spoken interaction. Do not invent venues, events, affiliations, hours, prices, or facts; flag details that need verification. No ticket, purchase, account, posting, or existing friend group should be required. Include a title, step-by-step adventure, optional invitation, reflection prompt, and one idea to pass it forward."
  ].join("\n");
  async function copyPrompt() {
    try { await navigator.clipboard.writeText(prompt); setCopied(true); window.setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  }
  return (
    <section className="adventure-builder-section builder-with-spec" id="make-an-adventure" aria-labelledby="builder-title">
      <div className="builder-header">
      <div className="builder-intro">
        <p className="eyebrow">PLAY IT FORWARD · MAKE IT YOURS</p>
        <h2 id="builder-title">BUILD AN<br/><em>ADVENTURE.</em></h2>
        <p>Choose a curated adventure or create your own. Add optional activities, practical access needs and a gathering invitation where applicable. Nothing is sent or posted.</p>
      </div>
      <div className="danger-mobile" role="status" aria-live="polite">
        <div className="danger-mobile-copy"><span className="danger-mobile-label">DANGER MOBILE // COMPANION MODULE</span><strong>{copied ? "QUEST ACQUIRED" : (artist || location || interests || template !== "none") ? "SIGNAL LOCKED" : "QUEST SYSTEM ONLINE"}</strong><p>{sidekickMessage}</p></div>
        <span className="danger-mobile-status" aria-hidden="true">●</span>
      </div>
      </div>
      <div className="builder-panel">
        <div className="builder-fields">
          <div className="builder-field sdk-field builder-template-field"><span className="builder-field-label">Choose a Side Quest template</span>
            <Select value={template} onValueChange={(value) => setTemplate(Array.isArray(value) ? value[0] ?? "none" : value ?? "none")}><SelectTrigger className="builder-select-trigger" aria-label="Choose a Side Quest template"><SelectValue /></SelectTrigger><SelectContent>{questTemplates.map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
            <span className="builder-template-description">{selectedTemplate[2]}</span>
            {template === "international-concert" && <Link className="text-link" href="/field-notes/access-across-borders/">Read the Croatia to Ninth Key example ↗</Link>}
            {template === "wild-web" && <a className="text-link" href="./find-leah/">Explore the Wild Web ↗</a>}
            {template === "ovo-wembley" && <a className="text-link" href="./the-exit-is-still-free/">Follow the inscription ↗</a>}
          </div>
          <label className="builder-field">Artist, creator or inspiration<input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist, creator, theme (optional)" /></label>
          <label className="builder-field">{template === "international-concert" ? "Departure and destination (optional)" : "City or region"}<input value={location} onChange={(e) => setLocation(e.target.value)} placeholder={template === "international-concert" ? "e.g. Zagreb, Croatia to Brooklyn, NY" : "City, neighborhood, or leave blank"} /></label>
          <label className="builder-field">Interests<textarea value={interests} onChange={(e) => setInterests(e.target.value)} rows={2} placeholder="Anything you want to explore…" /></label>
          <div className="builder-field sdk-field"><span className="builder-field-label">Start with</span>
            <Select value={activity} onValueChange={(value) => setActivity(Array.isArray(value) ? value[0] ?? activities[0][0] : value ?? activities[0][0])}><SelectTrigger className="builder-select-trigger" aria-label="Adventure starting activity"><SelectValue /></SelectTrigger><SelectContent>{activities.map(([value,label]) => <SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
          </div>
          <div className="builder-field sdk-field"><span className="builder-field-label">Budget</span>
            <Select value={budget} onValueChange={(value) => setBudget(Array.isArray(value) ? value[0] ?? "free or low-cost" : value ?? "free or low-cost")}><SelectTrigger className="builder-select-trigger" aria-label="Adventure budget"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="free or low-cost">Free or low-cost</SelectItem><SelectItem value="flexible">Flexible</SelectItem><SelectItem value="set a budget before suggesting activities">Set a budget</SelectItem></SelectContent></Select>
          </div>
          <div className="builder-field sdk-field"><span className="builder-field-label">Who might join?</span>
            <Select value={company} onValueChange={(value) => setCompany(Array.isArray(value) ? value[0] ?? "solo or open invitation" : value ?? "solo or open invitation")}><SelectTrigger className="builder-select-trigger" aria-label="Who might join the adventure"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="solo">Solo</SelectItem><SelectItem value="invite a friend">Invite a friend</SelectItem><SelectItem value="open invitation, opt-in">Open invitation (opt-in)</SelectItem><SelectItem value="community group">Community group</SelectItem></SelectContent></Select>
          </div>
          <label className="builder-field">Accessibility or practical needs<textarea value={accessNeeds} onChange={(e) => setAccessNeeds(e.target.value)} rows={2} placeholder="Communication or AAC, mobility, sensory, timing, transit (optional)" /></label>
        </div>
        {hosting && <section className="builder-fields" aria-label="Optional gathering details"><label className="builder-field">Event name<input value={eventName} onChange={e=>setEventName(e.target.value)} /></label><label className="builder-field">Date and time (include time zone)<input value={eventTime} onChange={e=>setEventTime(e.target.value)} /></label><label className="builder-field">Public venue or online meeting<input value={eventPlace} onChange={e=>setEventPlace(e.target.value)} /></label><label className="builder-field">Copy or edit your invitation elsewhere<textarea readOnly rows={7} value={invitation}/></label></section>}
        <div className="builder-output">
          <div className="builder-output-head"><h3>Your adventure prompt</h3><button className="button primary" type="button" onClick={copyPrompt}>{copied ? "COPIED ✓" : "COPY PROMPT"}</button></div>
          <textarea aria-label="Generated adventure prompt" className="builder-prompt" value={prompt} readOnly rows={15}/>
          <p className="builder-note" role="status">{copied ? "Copied to clipboard. Use it with your chosen assistant—or edit it yourself." : "This preview updates as you make choices. It stays on this page until you copy it."}</p>
        </div>
      </div>
      <aside className="builder-spec" aria-labelledby="builder-spec-title">
        <p className="eyebrow">UNOFFICIAL SATIRE · UNPAID SPEC AD</p>
        <h3 id="builder-spec-title" className="editorial-title-wide">NICE JACKET.<br/><em>WHERE’S MY CHECK?</em></h3>
        <figure className="editorial-media-figure">
          <a href="https://us.carhartt-wip.com/en-us/products/og-detroit-jacket-raven-black-stone-canvas-1129" aria-label="View the Carhartt WIP OG Detroit Jacket styling reference">
            <Image src="/images/phuck-unofficial-workwear-concept.webp" width={1122} height={1402} unoptimized alt="Phuck Godfellow, fictional esports broadcaster, in an imagined dark green workwear jacket. Unpaid spec concept: Nice jacket. Where’s my check? Play is free. Production isn’t." />
          </a>
          <figcaption className="editorial-note">AI-generated outfit visualization, not a product photo. Unofficial concept; no sponsorship or endorsement.</figcaption>
        </figure>
        <p>Find the <a href="https://us.carhartt-wip.com/en-us/products/og-detroit-jacket-raven-black-stone-canvas-1129">actual Carhartt WIP jacket reference</a> or <Link href="/field-notes/nice-jacket-wheres-my-check/">read Field Note 034 about the test</Link>. Exploring the outfit and supporting production are optional; the adventure remains free.</p>
      </aside>
    </section>
  );
}
