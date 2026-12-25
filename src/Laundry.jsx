import { useState, useEffect, useRef } from "react";
import { UsersThree, Eye, ChatCircleDots, Storefront, Tag, TShirt, WashingMachine, Package, CheckCircle, WarningCircle, ArrowDown, ArrowRight, Scan, ListChecks, Megaphone, Clock, IdentificationCard, DeviceMobile, MapTrifold, Handshake, ClipboardText, ArrowUpRight, Plus, Minus, BookOpen, ArrowsClockwise } from "@phosphor-icons/react";
import SiteFooter from "./SiteFooter";
import { SocialIcons } from "./Socials";
import { CaseLayout } from "./CaseShell";
import "./laundry.css";

const PAPER = "#FCFCFC", INK = "#3E2430", MUTED = "#716575", ACCENT = "#4C5FA8", TINT = "#DEE1EC";
const DISPLAY = "'Quicksand', system-ui, sans-serif", BODY = "'Nunito Sans', system-ui, sans-serif";
const THEME = { ink: INK, muted: MUTED, accent: ACCENT, line: TINT, paper: PAPER, display: DISPLAY, body: BODY };
const META = [
  ["role", "Field research, stakeholder conversations, ideation and systems mapping"],
  ["team", "Gauri Sharma, Abhineet Kumar, Purva Tekale, Riya Khattri, Shreya Shinde and Tanishka Vyas"],
  ["guided by", "Avni Sethi"],
  ["output", "Service proposal, gigamap and RFID proof of concept"],
];
const SECTIONS = [
  { id:"overview", label:"context" }, { id:"research", label:"field research" },
  { id:"process", label:"existing service" }, { id:"system", label:"research findings" },
  { id:"gigamap", label:"gigamap" }, { id:"idea", label:"concept direction" },
  { id:"redesign", label:"proposed service" }, { id:"testing", label:"prototype & feedback" },
  { id:"outcome", label:"feasibility & next steps" }, { id:"reflection", label:"my contribution" }
];

function Nav() {
  const [shown, setShown] = useState(true);
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const read = () => setPhone(window.innerWidth < 640);
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, []);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      // Near the very top, always show. Ignore tiny jitters.
      if (y < 80) {
        setShown(true);
      } else if (Math.abs(delta) > 6) {
        setShown(delta < 0); // scrolling up reveals, down hides
      }
      lastY.current = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = {
    fontFamily: BODY,
    fontSize: phone ? 12 : 15,
    color: INK,
    textDecoration: "none",
    textTransform: "lowercase",
  };
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: phone ? 8 : 20,
        padding: phone ? "16px 12px" : "22px clamp(20px,5vw,64px)",
        background: `${PAPER}f2`,
        backdropFilter: "blur(8px)",
        transform: shown ? "translateY(0)" : "translateY(-100%)",
        transition: "transform 340ms cubic-bezier(.2,.8,.2,1)",
        willChange: "transform",
      }}
    >
      <div style={{ marginRight: "auto", display: "flex" }}>
        <SocialIcons color={INK} hoverColor={ACCENT} size={phone ? 17 : 19} gap={phone ? 6 : 16} />
      </div>
      <a href="/" style={link}>
        gauri
      </a>
      {phone ? null : <span style={{ color: TINT }}>·</span>}
      <a href="/#about" style={link}>
        about
      </a>
      {phone ? null : <span style={{ color: TINT }}>·</span>}
      <a href="/#work" style={link}>
        work
      </a>
      {phone ? null : <span style={{ color: TINT }}>·</span>}
      <a href="mailto:gauritseringsharma@gmail.com" style={link}>
        contact
      </a>
    </nav>
  );
}

const Icon = ({ icon: I, size = 32, ...props }) => <I size={size} weight="duotone" aria-hidden="true" {...props} />;

function Section({ id, title, label, children }) {
  return <section className="ld-section" id={id}>
    {label && <p className="ld-kicker">{label}</p>}
    <h2>{title}</h2>
    {children}
  </section>;
}
function Photo({ name, alt, caption, fit = "cover" }) {
  return <figure className={'ld-photo '+(fit === "contain" ? "ld-document" : "")}>
    <img src={'/laundry-'+name} alt={alt} loading="lazy" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
function Cards({ items, columns = 2 }) {
  return <div className={'ld-grid ld-cols-'+columns}>
    {items.map(([I, title, copy]) => <article className="ld-card" key={title}>
      <Icon icon={I}/><h3>{title}</h3><p>{copy}</p>
    </article>)}
  </div>;
}
function Flow({ items, proposed = false }) {
  return <ol className={'ld-flow '+(proposed ? "ld-flow-proposed" : "")}>
    {items.map(([I,title,body,checkpoint]) => <li key={title} className={checkpoint ? "ld-checkpoint" : ""}>
      <span className="ld-flow-icon"><Icon icon={I} size={29}/></span>
      <div>{checkpoint && <span className="ld-check-label">{checkpoint}</span>}<h3>{title}</h3><p>{body}</p></div>
    </li>)}
  </ol>;
}
function MapImage({ name, alt, caption }) {
  const [zoom,setZoom] = useState(1);
  return <figure className="ld-map">
    <div className="ld-map-toolbar">
      <span>{Math.round(zoom*100)}%</span>
      <button type="button" aria-label="Zoom out" disabled={zoom<=1} onClick={()=>setZoom(z=>Math.max(1,z-.5))}><Icon icon={Minus} size={22}/></button>
      <button type="button" aria-label="Zoom in" disabled={zoom>=3} onClick={()=>setZoom(z=>Math.min(3,z+.5))}><Icon icon={Plus} size={22}/></button>
      <a href={'/laundry-'+name} target="_blank" rel="noreferrer" aria-label="Open full-size map"><Icon icon={ArrowUpRight} size={22}/></a>
    </div>
    <div className="ld-map-viewport" tabIndex={0} aria-label="Scrollable research map"><img src={'/laundry-'+name} alt={alt} loading="lazy" style={{width:(zoom*100)+'%',maxWidth:'none'}}/></div>
    <figcaption>{caption} Use + to zoom, scroll to explore, or open the full-size image.</figcaption>
  </figure>;
}
function CountDemo() {
  const [count,setCount] = useState(8);
  const over = count > 8;
  return <div className="ld-demo">
    <div className="ld-demo-header"><div><p className="ld-kicker">Try the proposed count rule</p><h3>{count} RFID tags detected</h3></div><div className="ld-stepper">
      <button type="button" aria-label="Remove one tag" disabled={count===0} onClick={()=>setCount(n=>n-1)}><Icon icon={Minus} size={24}/></button>
      <button type="button" aria-label="Add one tag" disabled={count===12} onClick={()=>setCount(n=>n+1)}><Icon icon={Plus} size={24}/></button>
    </div></div>
    <div className="ld-tag-tiles" aria-hidden="true">{Array.from({length:12},(_,i)=><span key={i} className={(i<count?'is-on ':'')+(i>=8&&i<count?'is-extra':'')}><Icon icon={Tag} size={26}/></span>)}</div>
    <div className="ld-status" role="status"><Icon icon={over?WarningCircle:count===0?Tag:CheckCircle} size={26}/><div><strong>{over?'Submission exceeds the limit':count===0?'Waiting for tags':'Within the 8-tag limit'}</strong><p>{over?`${count-8} extra ${count===9?'tag':'tags'}. Correct the submission before washing.`:count===0?'Add a tag to start.':'Submission can move to sorting.'}</p></div></div>
    <small>Interactive illustration of the concept, not the original prototype interface. RFID counts tags, not garments.</small>
  </div>;
}

const CURRENT = [
  [Package,"Submit laundry","Students drop off their laundry bags."],
  [Tag,"Identify and sort","Workers check handwritten room numbers and separate clothes by colour."],
  [WashingMachine,"Wash and dry","Clothes are processed in shared batches."],
  [TShirt,"Iron and regroup","Workers identify and group garments again."],
  [Package,"Pack and return","Bundles are sorted by hostel, floor and room."],
  [ClipboardText,"Collect and check","Students collect their bags and report any missing items."],
];
const PROPOSED = [
  [Tag,"Attach one tag per garment","Students use their own reusable, registered RFID tags."],
  [Scan,"Check the submission","Scan the tags and count them. More than eight tags flags a submission for correction.","Checkpoint 1 · Intake"],
  [WashingMachine,"Sort, wash and dry","The existing laundry process continues."],
  [Scan,"Record wash completion","Rescan registered tags after washing.","Checkpoint 2 · Post-wash"],
  [TShirt,"Iron and regroup","Prepare the garments for return."],
  [Scan,"Record completion","Rescan after ironing, before packaging and collection.","Checkpoint 3 · Post-ironing"],
  [Package,"Collect laundry","Students collect their completed laundry."],
];

function Title() {
  return <header className="ld-hero">
    <p className="ld-kicker">Systems & service design · Giga Lab · 2025</p>
    <h1>untangling <br className="ld-title-break"/>the knots</h1>
    <p className="ld-subtitle">Understanding overload in our college laundry system</p>
    <p className="ld-intro">From missing clothes and inconsistent rules to the people working behind the service, we explored how a familiar system could become more transparent, consistent and accountable.</p>
    <div className="ld-hero-note"><Icon icon={BookOpen} size={23}/> Academic team project · Research-led proposal, not a deployed service</div>
  </header>;
}

export default function Laundry() {
  useEffect(() => {
    if(document.getElementById("laundry-fonts")) return;
    const link=document.createElement("link");
    link.id="laundry-fonts"; link.rel="stylesheet";
    link.href="https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&family=Nunito+Sans:wght@400;600;700&family=Poppins:wght@300;400;500;600&display=swap";
    document.head.appendChild(link);
  },[]);
  return <div className="laundry-case">
    <Nav/>
    <CaseLayout theme={THEME} name="untangling the knots" meta={META} sections={SECTIONS} header={<Title/>} top={92}>
      <Section id="overview" title="We were already part of the system." label="Context">
        <p>As six students who had used the hostel laundry for over a year, we knew the frustrations first-hand. Some students waited weeks for their laundry; others lost garments or entire bundles. The number of clothes accepted also seemed to vary from one submission to another.</p>
        <Photo name="overload.jpg" alt="Stacks of laundry bags in the college laundry facility" caption="Laundry awaiting processing at the college facility."/>
        <div className="ld-callout"><Icon icon={ChatCircleDots} size={34}/><div><h3>Our research question</h3><p>How might we make the laundry service more transparent, consistent and accountable without adding unnecessary work for the people running it?</p></div></div>
      </Section>

      <Section id="research" title="Looking beyond our own complaints." label="Field research">
        <p>Our own experiences were a starting point, not the whole picture. We compared experiences across the team and spoke to other students to understand which issues kept recurring. We visited the laundry at different times to see its everyday operations.</p>
        <Cards items={[
          [UsersThree,"First-hand experiences","We compared the problems we and other students faced: missing garments, long waits and uneven garment limits."],
          [Eye,"On-ground observation","Repeated visits helped us see sorting, checking tags, washing, drying, ironing and packaging as an ongoing process."],
          [ChatCircleDots,"Stakeholder conversations","We spoke to laundry workers and the supervisor about their process, workload and the changes they wanted."],
          [Storefront,"Comparative research","We also spoke to external laundry service providers and people who used those services."],
        ]}/>
        <div className="ld-split ld-feature">
          <Photo name="sorting.jpg" alt="Workers manually sorting laundry on the floor" caption="Manual sorting and checking garment tags."/>
          <div><h3>The people behind the service</h3><p>A family working under a larger laundry provider ran the college operation. Different family members managed different stages at the same time. As demand grew, more family members joined to help manage the load.</p><p>Seeing this changed the way we viewed the problem. What felt like a simple delay to a student was often part of a much larger coordination challenge.</p></div>
        </div>
        <div className="ld-photo-grid">
          <Photo name="machines.jpg" alt="Industrial laundry machines" caption="Washing and drying equipment"/>
          <Photo name="ironing.jpg" alt="Laundry staff ironing garments" caption="Ironing and preparing garments"/>
        </div>
      </Section>

      <Section id="process" title="What the existing service looks like." label="Existing service">
        <p>We recorded the stages of the service and mapped the repeated manual work required to move garments from submission to collection.</p>
        <div className="ld-split ld-flow-layout"><Flow items={CURRENT}/><div className="ld-photo-grid ld-one">
          <Photo name="collection.jpg" alt="Laundry submission area" caption="Intake"/>
          <Photo name="racks.jpg" alt="Laundry organized on collection racks" caption="Return and collection"/>
        </div></div>
        <details className="ld-details"><summary>View our original process documentation</summary><div className="ld-details-body"><MapImage name="process.jpg" alt="Original photographed and mapped laundry steps" caption="Original process documentation assembled during the project."/></div></details>
      </Section>

      <Section id="system" title="Different complaints, connected problems." label="Research findings">
        <p>We brought our observations and conversations together to identify patterns. The same service was creating difficulties for students and workers in different ways.</p>
        <div className="ld-findings">
          {[
            ["Inconsistent garment limits","Unclear or unevenly enforced submission rules."],
            ["Missing or mixed-up clothes","Manual identification and repeated sorting made it difficult to trace garments."],
            ["Delayed returns and extra manpower","The amount of work and limited capacity could put pressure on daily operations."],
            ["Little information on laundry status","Students had limited visibility into the process and no clear way to resolve discrepancies."],
          ].map(([a,b])=><div key={a}><strong>{a}</strong><Icon icon={ArrowRight} size={22}/><span>{b}</span></div>)}
        </div>
        <h3 className="ld-subheading">Mapping the wider system</h3>
        <p>Our team identified 36 variables and grouped them into five areas: student behaviour, laundry operations, infrastructure, communication and service performance. We then drew connections between the issues, rather than treating them as isolated complaints.</p>
        <MapImage name="systemmap.jpg" alt="Original hand-drawn laundry system map showing connected problem areas" caption="Original system map from our research."/>
        <details className="ld-details"><summary>Explore the five areas of the system</summary><div className="ld-details-body"><Cards items={[
          [UsersThree,"Student behaviour","Submission habits, awareness of rules and accountability."],
          [ListChecks,"Laundry operations","Tagging, logging, garment sorting and workload."],
          [WashingMachine,"Infrastructure","Equipment, space, staffing and weather-dependent drying."],
          [ChatCircleDots,"Communication","Rule clarity, feedback and laundry status."],
          [Clock,"Service performance","Return times, complaints and garment loss as possible measures."],
        ]}/></div></details>
      </Section>

      <Section id="gigamap" title="Untangling the knots." label="Gigamap">
        <p>Our final gigamap brought together stakeholders, key variables and possible places to intervene. We used a tree metaphor: roots represented underlying issues, branches showed connected factors, and threads linked them across the system.</p>
        <MapImage name="gigamap.jpg" alt="Original research gigamap titled Untangling the Knots" caption="The team's gigamap, documenting how the wider laundry system was connected."/>
        <div className="ld-callout"><Icon icon={MapTrifold} size={32}/><div><h3>Where we chose to intervene</h3><p>Rather than replace the entire laundry service, we focused on garment identification, the submission limit and communication between students and workers.</p></div></div>
      </Section>

      <Section id="idea" title="Two ideas that work together." label="Concept exploration">
        <p>We considered alternatives across the existing process, including student logging, separate bags, complaint registers and ways to enforce the garment limit. We shortlisted two complementary directions:</p>
        <MapImage name="solutions.jpg" alt="Original hand-drawn idea map of possible laundry interventions" caption="The original pool of ideas explored by the team."/>
        <Cards items={[
          [Tag,"RFID-enabled garment tagging","Introduce a way to identify registered garments, count submissions and record progress at specific checkpoints."],
          [Megaphone,"Visual reminders and instructions","Communicate the rules and show students how to attach tags correctly before they submit laundry."],
        ]}/>
        <div className="ld-callout"><Icon icon={Handshake} size={34}/><div><h3>Why these two?</h3><p>Tracking alone would not help if students did not know the rules. Clear instructions and a consistent digital check could support each other while fitting into the existing workflow.</p></div></div>
      </Section>

      <Section id="redesign" title="A clearer journey for every submission." label="Proposed service">
        <p>Our proposed redesign uses reusable RFID tags linked to a student ID, with one tag attached to each garment. The existing washing process remains, but submission checks and three scanning checkpoints add a record of progress.</p>
        <div className="ld-comparison">
          <div><h3>Before</h3><p>Handwritten room numbers, manual checks and limited status visibility.</p></div>
          <div><h3>Proposed</h3><p>Registered tags, a consistent count rule and checkpoint-based status records.</p></div>
        </div>
        <Flow items={PROPOSED} proposed/>
        <div className="ld-callout"><Icon icon={DeviceMobile} size={33}/><div><h3>Proposed WhatsApp updates</h3><p>Recorded checkpoint updates could be shared with students through WhatsApp. This was a concept only; the integration was never developed.</p></div></div>
        <CountDemo/>
        <h3 className="ld-subheading">Making accountability shared</h3>
        <Cards items={[
          [IdentificationCard,"Students","Attach one tag per garment, follow the eight-garment limit and avoid bundling several items under a single tag."],
          [Scan,"Laundry workers","Scan registered tags at each checkpoint, process accepted submissions and flag discrepancies when detected."],
        ]}/>
        <p className="ld-note">A reader counts tags, not the actual garments. If multiple garments are bundled under one tag, it cannot verify the extra items. Clear instructions establish student responsibility for correct tagging, while handling errors and tag failures still need investigation.</p>
        <div className="ld-split ld-feature">
          <Photo name="tag.png" alt="Original concept rendering of a detachable flexible RFID ribbon with snap closure" caption="Proposed reusable RFID ribbon; design concept, not a manufactured tag." fit="contain"/>
          <div><h3>A tag designed for reuse</h3><p>We proposed a flexible, detachable silicone ribbon with an embedded RFID chip and snap closure, intended to avoid pinning or stitching through the garment.</p><p>It would need to withstand moisture, washing, heat and repeated handling. The mechanism and durability were not tested.</p></div>
        </div>
      </Section>

      <Section id="testing" title="Taking the idea back to the laundry." label="Proof of concept & stakeholder feedback">
        <p>Abhineet developed an RFID proof of concept using an ESP32 and a digital interface. It demonstrated tag scanning and the proposed count logic. I contributed to field research, collaborative ideation, and discussions with the people running the laundry.</p>
        <div className="ld-photo-grid">
          <Photo name="vendor-1.jpg" alt="Team demonstrating the RFID prototype at the laundry" caption="Setting up the technical demonstration"/>
          <Photo name="vendor-4.jpg" alt="RFID hardware demonstration alongside a laptop" caption="The scanning setup"/>
          <Photo name="vendor-3.jpg" alt="Laundry stakeholder looking at the RFID demonstration" caption="Discussing the scanning process"/>
          <Photo name="vendor-2.jpg" alt="Team in conversation with the laundry service stakeholders" caption="Sharing the proposed service with workers"/>
        </div>
        <div className="ld-callout"><Icon icon={ChatCircleDots} size={34}/><div><h3>What we heard</h3><p>The workers responded positively and expressed interest in trying the idea. They also told us that they had suggested changes to the college before, but felt their proposals had not been heard.</p></div></div>
        <p>The concept was shared and discussed, not piloted through a full laundry cycle. The positive response showed interest in the direction, not evidence of improved turnaround time or fewer lost garments.</p>
      </Section>

      <Section id="outcome" title="Could this work beyond a prototype?" label="Feasibility & next steps">
        <p>Indicative Indian supplier listings provide a starting point for estimating component costs. The figures below are based on December 2026 market research, not the original project cost or a manufacturing quote.</p>
        <div className="ld-cost-grid">
          <article><Icon icon={Tag}/><strong>₹20–35</strong><span>per washable RFID tag at indicative procurement quantities</span></article>
          <article><Icon icon={UsersThree}/><strong>₹320–560</strong><span>per student for the original proposal of 16 tags (two sets of eight)</span></article>
          <article><Icon icon={Scan}/><strong>₹10,500+</strong><span>basic desktop UHF reader, before GST</span></article>
        </div>
        <p className="ld-note">Costs exclude custom ribbon fabrication, GST where applicable, shipping, installation, software, maintenance and replacements. Reader and tag compatibility and durability need to be tested.</p>
        <details className="ld-details"><summary>Market price references</summary><div className="ld-details-body ld-sources">
          <a href="https://rfidsoftwares.com/products/rfid-tags-labels/nxp-u8-washable-polyester-uhf-rfid-laundry-tag-70x15mm/" target="_blank" rel="noreferrer">Washable polyester RFID tags · RFID Softwares <Icon icon={ArrowUpRight} size={17}/></a>
          <a href="https://www.encstore.com/uhf-rfid-laundry-tags-for-hospital-linen-management-enc5128" target="_blank" rel="noreferrer">Textile laundry tags · EnCstore <Icon icon={ArrowUpRight} size={17}/></a>
          <a href="https://www.indiarfidstore.com/Silicone-Laundry-Tag" target="_blank" rel="noreferrer">Silicone laundry tags · Identium <Icon icon={ArrowUpRight} size={17}/></a>
          <a href="https://www.indiarfidstore.com/UDR-111-DESKTOP-READER" target="_blank" rel="noreferrer">Desktop RFID reader · Identium <Icon icon={ArrowUpRight} size={17}/></a>
        </div></details>
        <h3 className="ld-subheading">What would need testing next?</h3>
        <Cards columns={3} items={[
          [ArrowsClockwise,"Tag durability","Test repeated washing, drying, closure security and safe handling around ironing."],
          [Scan,"Scan accuracy","Check whether wet, stacked or densely packed tags can be reliably read."],
          [ClipboardText,"Service pilot","Measure workload, missing items and turnaround times before and after a small pilot."],
        ]}/>
        <div className="ld-callout"><Icon icon={CheckCircle} size={32}/><div><h3>Where the project ended</h3><p>We completed the systems research, gigamap, service proposal and technical proof of concept. The ribbon, WhatsApp integration and end-to-end service remained proposals. The service was not deployed.</p></div></div>
      </Section>

      <Section id="reflection" title="The problem is rarely just what you see." label="My contribution & reflection">
        <div className="ld-reflection">
          <p>My main contribution was on-ground research, and I worked with the team to understand the existing service, speak with stakeholders, brainstorm ideas and develop the gigamap. Abhineet led the RFID prototype development.</p>
          <p>This project taught me to look beyond my own experience as a user. Listening to the people working behind the service helped us recognize that a useful redesign must account for both the people using it and the people keeping it running.</p>
        </div>
        <a className="ld-back" href="/#work"><Icon icon={ArrowRight} size={21}/> Explore more work</a>
      </Section>
    </CaseLayout>
    <SiteFooter tint={ACCENT} heading={<h2 style={{fontFamily:"'Poppins', system-ui, sans-serif",fontSize:"clamp(28px,5.8vw,68px)",fontWeight:600,lineHeight:1.04,letterSpacing:"-.02em",margin:0}}>let's connect</h2>}/>
  </div>;
}
