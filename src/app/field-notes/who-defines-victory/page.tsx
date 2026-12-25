import RelatedFieldNotes from "../../components/RelatedFieldNotes";
import { SITE_ORIGIN, definePageMetadata } from "@/lib/site-metadata";
import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import SiteDirectoryFooter from "../../components/SiteDirectoryFooter";
import type { Metadata } from "next";

const path = "/field-notes/who-defines-victory/";
export const metadata: Metadata = definePageMetadata({
  title: "Who Defines Victory? | PLAY IT FORWARD",
  description: "A field note on AI-assisted storytelling, Veiled Dominion, and building endings where agency matters more than domination.",
  alternates: { canonical: SITE_ORIGIN + path }
});

export default function WhoDefinesVictory() {
  return <main className="field-notes">
    <header className="topbar page-pathways"><nav aria-label="Page pathways"><Link href="/field-notes/">Field Notes</Link><Link href="/music/devour/">DEVOUR</Link><Link href="/route/">Tour Map</Link></nav></header>
    <article className="editorial-article editorial-article-spaced">
      <Breadcrumbs items={[{label:"Home",href:"/"},{label:"Field Notes",href:"/field-notes/"},{label:"Who Defines Victory?",href:path}]}/>
      <p className="eyebrow">PLAY IT FORWARD · FIELD NOTES 018 · 1 DECEMBER 2026</p>
      <h1 className="editorial-title-wide">WHO DEFINES<br/><em>VICTORY?</em></h1>
      <p className="editorial-lede-fluid">The question is not only whether someone wins. It is: what counts as total victory, and who gets to define it?</p>

      <p>We build stories, games, creative tools and public records inside systems that often treat a conflict as a flat board: one move, one opponent, one winner. But people live in more than one dimension. History, money, care, access, family and power all affect what choices are actually available—and who carries the cost afterward.</p>

      <h2>The scene where the game changes</h2>
      <p>In the current <em>Urban Alien Adventures</em> development, the Royal Observatory scene is the hinge. Two characters arrive at a life-changing choice from different positions. They change sides in relation to the argument; the emotional gap between them remains. They continue drawing toward one another like the sun and moon, but attraction does not settle their disagreement or transfer one person’s agency to the other.</p>
      <p>Here the audience meets <em>Veiled Dominion</em> and enters the Bandersnatch section of the adventure. The game makes the conflict playable, with layered strategy and meaningful routes. It does not decide an intimate choice for the characters. <em>50 Ways to Leave Another</em> supplies the larger question: can an ending count as success without requiring domination, forced agreement or an ultimate victory over someone else?</p>
      <p>That is the working theme—not a finished canon of every possible ending. A player may discover a path that preserves agency, changes the rules, or leaves the board. Each route still has consequences. The story does not promise reconciliation or an easy exit.</p>

      <h2>Why “2D chess” is the metaphor</h2>
      <p>She describes the outside world as playing 2D chess: it focuses on the visible move and the immediate winner while treating the deeper conditions as if they were flat. Her idea of 3D chess is a different meta—read the history and incentives, account for more than one perspective, and consider consequences across time. This is her interpretive metaphor, not a factual claim about all people or institutions.</p>
      <p>The visual language can carry it: a flat top-down board gives way to stacked planes; the couple reverse positions while space stays between them; the same chess geometry reappears in a digital arena where rules, limits and sportsmanship are visible. The combat can remain intense. The design goal is to make restraint, perspective-taking and accepting a loss playable, instead of treating unpredictable violence as the only credible solution.</p>

      <h2>Factual records are context, not one conspiracy</h2>
      <p>The creative comparison can draw on real records about how institutions shape people’s options, provided each record remains distinct and dated. For example, the Minnesota Family Investment Program began as a seven-county demonstration in 1994 and became statewide in 1998; current Minnesota policy includes child-support cooperation rules and good-cause exceptions. The story can ask how assistance and administrative conditions interact without reducing the program or the people who rely on it to a single slogan. <a href="https://www.mnhs.org/library/findaids/gr01605.html" target="_blank" rel="noreferrer">Minnesota Historical Society’s MFIP records</a> · <a href="https://www.dhs.state.mn.us/main/idcplg?IdcService=GET_DYNAMIC_CONVERSION&RevisionSelectionMethod=LatestReleased&dDocName=cm_00122106" target="_blank" rel="noreferrer">Minnesota DHS good-cause guidance</a>.</p>
      <p><em>Dobbs</em> was decided on 24 June 2022 and returned abortion regulation to elected representatives; laws differ by state. Minnesota has its own statutory protections. This is a political timeline with jurisdictional differences, not a uniform national present. <a href="https://www.supremecourt.gov/opinions/21pdf/19-1392_6j37.pdf" target="_blank" rel="noreferrer">Supreme Court opinion</a> · <a href="https://www.revisor.mn.gov/statutes/cite/145.409" target="_blank" rel="noreferrer">Minnesota Statute §145.409</a>.</p>
      <p>The DOJ said its January 2026 Epstein Files Transparency Act publication totaled nearly 3.5 million pages and warned that the material may include unrelated or falsely submitted items. GAO reported broad DOGE-team access across systems at several agencies but could not determine individual members’ permissions from the information supplied. A separate Treasury audit found no evidence that a DOGE employee changed system data. These records support scrutiny of institutions, disclosure and accountability; they do not establish a connection between Epstein’s crimes, welfare policy, abortion law, artificial gestation and any named individual’s personal system access. <a href="https://www.justice.gov/opa/pr/department-justice-publishes-35-million-responsive-pages-compliance-epstein-files" target="_blank" rel="noreferrer">DOJ release</a> · <a href="https://www.gao.gov/products/gao-26-108192" target="_blank" rel="noreferrer">GAO agency-access review</a> · <a href="https://www.gao.gov/products/gao-26-108131" target="_blank" rel="noreferrer">GAO Treasury review</a>.</p>
      <p>Historical research abuses are another distinct record. The CDC documents the Tuskegee study’s 1932–1972 duration and the absence of evidence that informed consent was obtained. Current ethics and future science should be examined with care, not used to imply that every new technology repeats the same history. FDA’s artificial-womb discussion concerned research into support for extremely premature infants; it is not evidence of a technology that can gestate a person from conception. <a href="https://www.cdc.gov/tuskegee/about/index.html" target="_blank" rel="noreferrer">CDC: Tuskegee study</a> · <a href="https://www.fda.gov/advisory-committees/pediatric-advisory-committee/presentations-september-19-2023-meeting-pediatric-advisory-committee" target="_blank" rel="noreferrer">FDA artificial-womb meeting materials</a>.</p>
      <p>Those are separate historical and current records. Their use in the fiction is an authorial comparison about power and choice, not proof that one system caused another or that a coordinated plan exists.</p>

      <section className="editorial-card editorial-card-spaced" id="research-agenda">
        <p className="eyebrow">RESEARCH AGENDA · OPEN QUESTIONS</p>
        <h2>What we need to learn</h2>
        <ol>
          <li>When does AI help a creator recover their own intention under cognitive or emotional load, and when does it take over authorship? Compare question-led prompts, ordinary drafting assistance and no-AI workflows; measure user control, perceived burden, recall and the ability to continue without the tool.</li>
          <li>Do branching endings help players notice agency, trade-offs and alternatives, or do they simply reward exploration? Test the clarity and emotional meaning of the route design before claiming any social or wellbeing outcome.</li>
          <li>How can table reads and interactive play be co-designed with the communities represented, without asking participants to disclose personal trauma or treating a story session as therapy?</li>
          <li>Can a people-first production model pay for the work, accessibility, rights review and maintenance without shifting essential labor onto unpaid contributors? Track actual costs, paid work, time, rights and repeatability before claiming sustainability.</li>
        </ol>
        <p>One relevant actor-training paper describes an AI tool that asked context-specific questions instead of writing the actor’s journal; its 14-day field study involved 29 professional and student actors. It offers a design hypothesis about scaffolding, not evidence for our game, all creators, people in distress or clinical treatment. A 2025 survey of 166 adults asked about meaningful gaming experiences and perceived effects; retrospective reports are not proof that a particular game causes those effects. <a href="https://arxiv.org/abs/2607.24751" target="_blank" rel="noreferrer">Kang, “Stop Writing for Me” (2026)</a> · <a href="https://arxiv.org/abs/2507.18084" target="_blank" rel="noreferrer">Devasia et al., “Eudaimonic Gaming Experiences” (2025)</a> · <a href="https://arxiv.org/abs/2105.05306" target="_blank" rel="noreferrer">Jovanovic et al., review of intelligent interactive technologies (2021)</a>.</p>
        <p>Before collecting or analyzing participant data as research, identify the appropriate ethics review, consent, compensation, privacy and safeguarding requirements. Creative playtests and a research study are different activities. The project is not a treatment and makes no clinical efficacy claim.</p>
      </section>

      <h2>Writer’s room: make the question playable</h2>
      <ol>
        <li><strong>Anchor the premise.</strong> Keep “What is total victory, and who defines it?” visible beside the observatory scene. Record which facts belong to the fictional world and which are sourced external context.</li>
        <li><strong>Track each character.</strong> For each, write the immediate want, long-term fear, information held, decision boundary, and what they can change. Do not give one character authority over another’s body or inner life.</li>
        <li><strong>Map the game transition.</strong> Show precisely when the story enters Veiled Dominion and the Bandersnatch section. Make the player’s available choices and consequences understandable before a choice is made.</li>
        <li><strong>Design outcomes without a single required winner.</strong> Treat tactical success, negotiated change, retreat, refusal and unresolved separation as distinct possibilities. None is automatically the correct ending; none requires the story to promise mutual reconciliation.</li>
        <li><strong>Preserve the unresolved gap.</strong> After every branch, check whether the relationship still carries the history and values that made the conflict matter. Attraction alone must not erase them.</li>
      </ol>

      <h2>Table read: test the scene, not the participants</h2>
      <p>Prepare a short packet with the scene, a one-page timeline, character boundaries and a content note. Invite readers into a clearly scoped session with agreed credit and compensation or voluntary terms. Offer a pause/skip option. Do not ask anyone to disclose personal experiences to make the scene “more authentic.”</p>
      <p>Read the observatory scene once without interruption. In a second pass, mark where a character’s position changes and where the gap remains. Then read the Bandersnatch choice map as a table exercise. Ask:</p>
      <ul>
        <li>Who seemed to define victory at the start, and did that authority change?</li>
        <li>Did each character retain agency even when the other disagreed?</li>
        <li>Could you explain the stakes and rules of the digital combat without confusing them with literal war?</li>
        <li>Did any route feel meaningful without requiring domination? What did each route cost?</li>
        <li>Where did the scene feel emotionally truthful, confusing, or too quick to resolve?</li>
      </ul>
      <p>Capture craft observations and voluntary feedback, not diagnoses or private disclosures. A table read is a development tool; it does not establish audience impact or clinical benefit. Revise the scene map and record why each change was made.</p>

      <h2>A studio that can keep doing the work</h2>
      <p>Loptr Lab’s mission is to build toward a people-first, accessibility-first and self-sustaining creative practice: money sustains the work; meaningful change is its purpose. The operating question is therefore not only “Can this earn revenue?” but “Can it earn revenue while paying people fairly, preserving their rights, maintaining accessible tools and leaving enough room to create the next work?”</p>
      <p>Potential income routes—commissioned production, workshops, licensing original work and aligned support—remain hypotheses to validate, not booked revenue or a proven business model. No one should be asked to contribute unpaid professional labor under a promise of future pay. The first useful measures are small and observable: a finished, rights-aware proof of concept; a documented production cost; an accessible review; paid or clearly voluntary participation; and a repeatable next step.</p>

      <section className="editorial-card editorial-card-spaced">
        <p className="eyebrow">INDEPENDENT DEVELOPMENT · OPEN TO CORRECTION</p>
        <h2>The question we carry forward</h2>
        <p>Can a game, a story and a studio change what counts as winning—without pretending the power gap, the cost or the choice has disappeared?</p>
        <div className="editorial-actions"><Link className="button primary" href="/field-notes/">MORE FIELD NOTES ↗</Link><a className="button secondary" href="https://ibloud.github.io/research/" target="_blank" rel="noreferrer">RESEARCH PROGRAMME ↗</a><a className="button secondary" href="https://www.skool.com/aifilmcareeraccelerator/about" target="_blank" rel="noreferrer">AI FILM CAREER ACCELERATOR ↗</a></div>
        <p className="editorial-note">Independent project. No relationship, endorsement, studio affiliation or funding commitment from the AI Film Career Accelerator or AI Filmmakers Directory is implied.</p>
      </section>
    </article>
    <RelatedFieldNotes current="who-defines-victory"/>
    <SiteDirectoryFooter tagline="INDEPENDENT · FAN-LED · ACCESSIBLE · FIELD NOTES"/>
  </main>;
}
