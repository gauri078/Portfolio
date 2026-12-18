import React, { useState, useEffect, useRef } from "react";
import SiteFooter from "./SiteFooter";
import { SocialIcons } from "./Socials";
import { CaseLayout, StepLabel, ProblemCard, StatRow, KeyLearning } from "./CaseShell";

/*
  TapIn.jsx
  A collaborative tool that helps college students navigate group projects
  with more clarity, connection, and confidence. Built end to end in two weeks
  for Semester 6, Interaction Design, mentored by Parag Sarma.

  Shell constants match Portfolio.jsx exactly so the background is seamless
  across the whole site. Only the accent family shifts for this project:
  a sage green sampled from the deck's own geometry.
*/

/* ---- shell constants (fixed across the site) ---- */
const PAPER = "#FCFCFC"; // matches Portfolio.jsx
const INK = "#3E2430"; // deep wine
const MUTED = "#8A6F7C";

/* ---- tapin accent family (sage green) ---- */
const ACCENT = "#6E7E3D"; // sage, deepened for text and headings
const TINT = "#C3CE93"; // soft sage, for pills and fills
const FRAME = "#EEF1DF"; // palest wash, for panels and screen backdrops
const LINE = "#E2E6CD"; // hairline on the wash

const SANS = "'Poppins', system-ui, -apple-system, sans-serif";

// what the shared case study frame wears on this page
const THEME = { ink: INK, muted: MUTED, accent: ACCENT, line: LINE, paper: PAPER, display: SANS, body: SANS };

const META = [
  ["role", "solo, end to end"],
  ["timeline", "2-week workshop + later portfolio iteration"],
  ["scope", "research to hi-fi prototype"],
  ["tools", "figma"],
  ["mentor", "parag sarma"],
];

const SECTIONS = [
  {id:"overview",label:"overview"},{id:"research",label:"primary research"},{id:"synthesis",label:"synthesis"},
  {id:"personas",label:"personas"},{id:"competitive",label:"competitive landscape"},{id:"ia",label:"architecture"},
  {id:"solution",label:"design decisions"},{id:"trust",label:"trust & safety"},{id:"reflection",label:"reflection"},
];

/* ------------------------------------------------------------------ */
/* viewport                                                            */
/* ------------------------------------------------------------------ */
function useViewport() {
  const [w, setW] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return { w, isPhone: w < 640, isTablet: w >= 640 && w < 1024 };
}

/* ------------------------------------------------------------------ */
/* typer, character reveal on scroll into view                        */
/* ------------------------------------------------------------------ */
function Typer({ text, size, weight = 600, color = INK, as = "h2", once = false }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const played = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setOn(true);
            played.current = true;
          } else if (!once && !e.isIntersecting) {
            if (played.current) setOn(false);
          }
        });
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);

  const Tag = as;
  const chars = Array.from(text);
  return (
    <Tag
      ref={ref}
      style={{
        margin: 0,
        fontFamily: SANS,
        fontWeight: weight,
        fontSize: size,
        lineHeight: 1.04,
        letterSpacing: "-0.01em",
        color,
        textTransform: "lowercase",
      }}
    >
      {chars.map((c, i) => (
        <span
          key={i}
          style={{
            display: "inline-block",
            whiteSpace: c === " " ? "pre" : "normal",
            transform: on ? "translateY(0)" : "translateY(0.5em)",
            opacity: on ? 1 : 0,
            transition: `transform 520ms cubic-bezier(.2,.8,.2,1) ${
              i * 26
            }ms, opacity 520ms cubic-bezier(.2,.8,.2,1) ${i * 26}ms`,
          }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* nav, fixed, hides on scroll down, reveals on scroll up             */
/* ------------------------------------------------------------------ */
function NavItem({ label, href, compact }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: SANS,
        fontSize: compact ? 13 : 15,
        fontWeight: 500,
        textTransform: "lowercase",
        textDecoration: "none",
        color: hover ? ACCENT : INK,
        transition: "color 200ms ease",
      }}
    >
      {label}
    </a>
  );
}

function Nav() {
  const { isPhone } = useViewport();
  const [shown, setShown] = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 80) setShown(true);
      else if (Math.abs(delta) > 6) setShown(delta < 0);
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

  return (
    <nav
      style={{
        position: "fixed",
        top: isPhone ? 16 : "clamp(22px, 3.4vw, 38px)",
        right: isPhone ? 16 : "clamp(24px, 6vw, 72px)",
        left: isPhone ? 16 : "clamp(24px, 6vw, 72px)",
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        pointerEvents: "none",
        transform: shown ? "translateY(0)" : "translateY(-160%)",
        transition: "transform 340ms cubic-bezier(.2,.8,.2,1)",
        willChange: "transform",
      }}
    >
      <SocialIcons color={INK} hoverColor={ACCENT} size={isPhone ? 15 : 17} gap={isPhone ? 12 : 16} />
      <div style={{ display: "flex", alignItems: "center", gap: isPhone ? 14 : 26, pointerEvents: "auto" }}>
        <NavItem label="gauri" href="/" compact={isPhone} />
        <NavItem label="about" href="/#about" compact={isPhone} />
        <NavItem label="work" href="/#work" compact={isPhone} />
        <NavItem label="contact" href="/#contact" compact={isPhone} />
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/* layout primitives                                                  */
/* ------------------------------------------------------------------ */
function Section({ children, id, style }) {
  return (
    <section
      id={id}
      style={{
        maxWidth: 1180,
        margin: "0 auto",
        padding: "clamp(60px,8vw,108px) clamp(20px,5vw,64px) 0",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

function ThreadRule({ style }) {
  return (
    <div
      aria-hidden
      style={{
        maxWidth: 1180,
        margin: "clamp(64px,9vw,120px) auto 0",
        padding: "0 clamp(20px,5vw,64px)",
        ...style,
      }}
    >
      <div style={{ height: 1, background: LINE }} />
    </div>
  );
}

/* small eyebrow label above section headings */
function Kicker({ children }) {
  return (
    <p
      style={{
        margin: "0 0 14px",
        fontFamily: SANS,
        fontSize: 12,
        fontWeight: 600,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: ACCENT,
      }}
    >
      {children}
    </p>
  );
}

/* body paragraph */
function P({ children, style }) {
  return (
    <p
      style={{
        margin: "0 0 18px",
        fontFamily: SANS,
        fontSize: "clamp(15px,1.15vw,17px)",
        lineHeight: 1.72,
        fontWeight: 400,
        color: INK,
        maxWidth: 720,
        textTransform: "lowercase",
        ...style,
      }}
    >
      {children}
    </p>
  );
}

function Pill({ children, solid }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: SANS,
        fontSize: 13,
        fontWeight: 500,
        padding: "6px 14px",
        borderRadius: 999,
        textTransform: "lowercase",
        background: solid ? TINT : FRAME,
        color: solid ? "#3f4a1c" : INK,
        border: solid ? "none" : `0.5px solid ${LINE}`,
      }}
    >
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Phone screenshots preserve their original aspect ratio. */
const screen = (slug) => `/tapin/${slug}.png`;
const SCREEN_HEIGHTS = {
  "profile": 849, "profile-2": 841, "profile-3": 849,
  "ongoing-project": 841, "past-project": 841,
};

function Phone({ src, label, w = 250, eager = false }) {
  return (
    <figure style={{ margin: 0, width: w, maxWidth: "78vw", flex: "0 0 auto" }}>
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${label} full-size`}
        style={{
          display: "block",
          borderRadius: 26,
          overflow: "hidden",
          background: FRAME,
          border: `1px solid ${LINE}`,
          boxShadow: "0 18px 40px -28px rgba(62,36,48,0.5)",
        }}
      >
        <img
          src={src}
          alt={`TapIn — ${label}`}
          width={390}
          height={SCREEN_HEIGHTS[src.split("/").pop().replace(".png", "")] || 844}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </a>
      <figcaption style={{ fontFamily: SANS, fontSize: 12.5, color: MUTED, marginTop: 12, textTransform: "lowercase" }}>
        {label}
      </figcaption>
    </figure>
  );
}

/* horizontal, scrollable row of phones */
function PhoneRow({ children }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "clamp(18px,3vw,34px)",
        overflowX: "auto",
        paddingBottom: 8,
        margin: "8px 0 0",
        WebkitOverflowScrolling: "touch",
      }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* sections                                                           */
/* ------------------------------------------------------------------ */
function Title() {
  const { isPhone } = useViewport();
  return (
    <Section
      style={{
        paddingTop: isPhone ? 120 : "clamp(150px, 20vh, 240px)",
        paddingBottom: 0,
      }}
    >
      <Kicker>product design · 2025</Kicker>
      <Typer
        text="tapin"
        as="h1"
        once
        size="clamp(64px, 13vw, 168px)"
        color={INK}
      />
      <p
        style={{
          margin: "clamp(22px,3vw,34px) 0 0",
          fontFamily: SANS,
          fontSize: "clamp(17px,1.6vw,22px)",
          lineHeight: 1.6,
          fontWeight: 400,
          color: INK,
          maxWidth: 640,
          textTransform: "lowercase",
        }}
      >
        a collaborative tool exploring how college students can participate in group projects with more clarity, connection and confidence.
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
          marginTop: "clamp(28px,4vw,42px)",
        }}
      >
        <Pill solid>research</Pill>
        <Pill>synthesis</Pill>
        <Pill>3 personas</Pill>
        <Pill>problem framing</Pill>
        <Pill>hi-fi concept prototype</Pill>
      </div>
      <div style={{ marginTop: "clamp(32px,5vw,64px)", background: FRAME, border: `1px solid ${LINE}`, borderRadius: 20, padding: "clamp(16px,3vw,38px)" }}>
        <PhoneRow>
          <Phone src={screen("home")} label="home" w={230} eager />
          <Phone src={screen("team-match")} label="team matching" w={230} eager />
          <Phone src={screen("task-board")} label="collaboration" w={230} eager />
        </PhoneRow>
      </div>
    </Section>
  );
}


/* Research and product decisions — original workshop and subsequent portfolio iteration. */
const panel = { background: FRAME, border: `1px solid ${LINE}`, borderRadius: 16, padding: "clamp(18px,3vw,30px)" };
const h3 = { margin: "0 0 10px", font: `600 clamp(17px,1.8vw,22px)/1.4 ${SANS}`, color: INK };
const body = { margin: 0, font: `400 15px/1.75 ${SANS}`, color: MUTED };
function Grid({children, cols=2}) {
  return <div style={{display:"grid",gridTemplateColumns:`repeat(auto-fit,minmax(min(100%,${cols===3?230:300}px),1fr))`,gap:20,marginTop:24}}>{children}</div>;
}
function Evidence({file,title,caption}) {
  const src="/tapin/research/"+file+".png";
  return <figure style={{margin:"24px 0 0"}}>
    <a href={src} target="_blank" rel="noopener noreferrer" style={{display:"block",border:`1px solid ${LINE}`,borderRadius:14,overflow:"hidden",background:FRAME}}>
      <img src={src} alt={title} loading="lazy" decoding="async" width="1920" height="1080" style={{width:"100%",height:"auto",display:"block"}}/>
    </a>
    <figcaption style={{...body,fontSize:12.5,marginTop:9}}>{caption}</figcaption>
  </figure>;
}
function Heading({n,label,title}) {
  return <><StepLabel theme={THEME} n={n}>{label}</StepLabel><Typer text={title} size="clamp(28px,4vw,46px)" /><div style={{height:24}}/></>;
}
function Overview() {
  return <Section id="overview">
    <Heading n="01" label="overview" title="group work is more than splitting tasks"/>
    <ProblemCard theme={THEME} statement="Group assignments can become a cycle: one student takes over, another disengages, and a quieter teammate never gets a chance to contribute." hmw="How can we design a digital environment that changes the way students participate in group projects?"/>
    <div style={{height:26}}/>
    <P>TapIn explores the human side of collaboration: how college students form teams, share responsibility, communicate and learn from one another. I developed the original concept and high-fidelity prototype independently over a two-week workshop in Semester 6, mentored by Parag Sarma. I later revisited the prototype for this portfolio, extending the interactions and resolving inconsistencies.</P>
    <StatRow theme={THEME} style={{marginTop:24}} stats={[["2 weeks","original academic project"],["5–6","classmates interviewed, approximately"],["3","synthesised student archetypes"],["1","independent design process"]]}/>
    <div style={{...panel,marginTop:26}}><h3 style={h3}>What this case study is — and isn't</h3><p style={body}>A concept prototype grounded in qualitative research. The original workshop involved informal project critique from faculty and classmates; the later design refinements are proposed interactions, not a shipped product or a validated intervention.</p></div>
  </Section>;
}
function Primary() {
  const topics=["How do you feel when assigned a group project? Do you prefer working alone or with others, and why?","How have previous group projects influenced your trust in teammates and your willingness to delegate?","How do you divide tasks, and what happens when someone misses a deadline or does not contribute?","What happens when teammates have different working styles, standards or ideas?","How comfortable are you with asking for help, disagreeing or speaking up?","Can you describe a successful group experience? What made it work?","What would help you feel more confident participating in future group projects?"];
  return <Section id="research">
    <Heading n="02" label="primary research" title="i began with people i had actually worked with"/>
    <P>I spoke to roughly five or six classmates with whom I had worked, deliberately choosing people I perceived to have different ways of working. I also had informal conversations with a few junior students. This was a small, convenience-based qualitative sample, not a representative study. The majority of the insights came from the primary conversations.</P>
    <div style={panel}><h3 style={h3}>Reconstructed interview prompts</h3><p style={body}>These are inferred prompts based on my surviving interview insights, not a verbatim record of the original questions.</p><ul style={{...body,paddingLeft:20,marginBottom:0}}>{topics.map(t=><li key={t}>{t}</li>)}</ul></div>
    <Grid>
      <div><Evidence file="individual-insights" title="Original interview synthesis: individual working" caption="Original workshop slide · insights from students who preferred individual work. Click to examine the notes."/></div>
      <div><Evidence file="team-insights" title="Original interview synthesis: team working" caption="Original workshop slide · insights from students who preferred teamwork."/></div>
    </Grid>
    <Grid>
      {[["Trust shapes the willingness to participate","One interviewee's motivation depended on whether she could trust her teammates to share the workload."],["Control is often learned","Earlier experiences of uneven work distribution reinforced a habit of taking over, even when later teammates were more capable."],["The same conflict appears on both sides","Even students who preferred teamwork described compensating for others or independently salvaging critical tasks."],["Working styles and confidence vary","Differences in pace, standards and willingness to disagree made some students avoid conflict or keep their ideas to themselves."],["Skills and structure matter","Participants wanted complementary competencies, defined responsibilities and greater predictability."],["Positive experiences can shift behaviour","Some participants described consciously listening and sharing control after successful group experiences."]].map(([t,b])=><div key={t} style={panel}><h3 style={h3}>{t}</h3><p style={body}>{b}</p></div>)}
    </Grid>
    <div style={{marginTop:26,borderLeft:`3px solid ${ACCENT}`,padding:"8px 18px"}}><p style={{...body,color:INK,fontSize:18}}>“Trying to listen to people, letting them do stuff if they're saying that they can.”</p><p style={{...body,fontSize:12}}>Anonymised excerpt from the original interview notes; not a representative claim.</p></div>
  </Section>;
}
function Affinity() {
  return <Section id="synthesis">
    <Heading n="03" label="synthesis" title="different behaviours, shared underlying tensions"/>
    <P>I organised the interview insights into affinity groups. The original map contains twelve labelled categories, including trust, fear, ownership, standards, structure, accountability and roles based on competency. The main tension was not simply solo versus team work: uncertainty about other people can make one student take over and another withdraw.</P>
    <Evidence file="affinity-map" title="Original affinity map with interview insight clusters" caption="Original affinity mapping from the two-week workshop. The notes are research synthesis, not transcript quotations."/>
    <Evidence file="hypotheses" title="Initial hypotheses about skill gaps, structure, communication, control and accountability" caption="Original workshop hypotheses. These guided the design direction and were not tested as causal claims."/>
    <Grid cols={3}>
      {[["Trust & autonomy","Give students a way to learn who they are working with before responsibilities are assigned."],["Structure & ownership","Make role expectations and contribution visible without making one student a manager of everyone else."],["Confidence & recognition","Lower the pressure to speak up, and offer meaningful reflection rather than competitive scores."]].map(([t,b])=><div key={t} style={panel}><h3 style={h3}>{t}</h3><p style={body}>{b}</p></div>)}
    </Grid>
  </Section>;
}
function Personas() {
  return <Section id="personas">
    <Heading n="04" label="personas" title="three ways students can respond to group work"/>
    <P>These are fictional archetypes synthesised from the interviews, not individual participants or fixed personality labels. A student may behave differently from project to project.</P>
    <Grid cols={3}>
      {[["reet kapoor","The over-controller","Wants to protect quality; takes on more than she should when expectations are unclear.","Visible task ownership, accepted responsibilities and updates."],["meher singh","The coasting contributor","Waits for direction and avoids taking ownership when others dominate the work.","Specific roles, small manageable tasks and shared check-ins."],["varun mishra","The quieter contributor","Has ideas but fears conflict or judgment and waits to be invited in.","A low-pressure way to contribute ideas and ask for support."]].map(([n,t,b,d])=><article key={n} style={panel}><Kicker>{t}</Kicker><h3 style={h3}>{n}</h3><p style={body}>{b}</p><p style={{...body,color:ACCENT,marginTop:16,fontWeight:500}}>Design implication</p><p style={body}>{d}</p></article>)}
    </Grid>
  </Section>;
}
function Competitors() {
  const items=[
    ["WhatsApp","Informal communication and project group chats","In my college experience, academic work competed with social conversations and many college groups; muted chats could make updates easier to miss.","A dedicated project conversation with tasks, deadlines and check-ins beside it.","https://faq.whatsapp.com/694350718331007/"],
    ["Google Classroom","Teacher-assigned coursework and submissions","In our classes, we mainly used it to receive and submit assignments, not to navigate team dynamics.","Use the assignment brief as a starting point; the student team then coordinates its own work.","https://support.google.com/edu/classroom/answer/6020265"],
    ["Trello / Notion","Flexible task tracking and organisation","Task tools allow ownership and status tracking; for this concept, the opportunity is to connect people's self-identified strengths with the work.","Suggest roles from skill gaps, explain the suggestion and let students accept or change it.","https://support.atlassian.com/trello/docs/adding-a-member-to-a-card/"],
  ];
  return <Section id="competitive">
    <Heading n="05" label="competitive landscape" title="not another chat or task management app"/>
    <P>This comparison was added in the later portfolio iteration. I looked at the tools students already use and the gap TapIn could address in our campus context. It is a focused workflow comparison, not an exhaustive feature audit.</P>
    <div style={{display:"grid",gap:14,marginTop:24}}>{items.map(([n,job,gap,opp,link])=><article key={n} style={panel}><h3 style={h3}>{n}</h3><Grid cols={3}><div><Kicker>Existing workflow</Kicker><p style={body}>{job}</p></div><div><Kicker>Observed opportunity</Kicker><p style={body}>{gap}</p></div><div><Kicker>TapIn's response</Kicker><p style={body}>{opp}</p></div></Grid><a href={link} target="_blank" rel="noreferrer" style={{color:ACCENT,fontSize:12}}>Product documentation ↗</a>{n.includes("Notion")&&<a href="https://www.notion.com/help/guides/getting-started-with-projects-and-tasks" target="_blank" rel="noreferrer" style={{color:ACCENT,fontSize:12,marginLeft:14}}>Notion projects and tasks ↗</a>}</article>)}</div>
  </Section>;
}
function Architecture() {
  return <Section id="ia">
    <Heading n="06" label="architecture & exploration" title="from an assignment to a shared reflection"/>
    <P>The original information architecture mapped welcome, account creation, profile, home, icebreakers, community, teams/projects and notifications. I used wireframes to explore these spaces before the high-fidelity screens. In the later iteration I extended the flow to include task ownership, check-ins and explicit feedback states.</P>
    <Evidence file="original-ia" title="Original information architecture for TapIn" caption="Original information architecture from the presentation, before the portfolio iteration."/>
    <Evidence file="wireframes" title="Early low-fidelity wireframes" caption="Early wireframes under the working name Huddl, before the TapIn visual identity was settled."/>
    <div style={{...panel,marginTop:28}}>
      <Kicker>Updated project journey</Kicker>
      <div style={{display:"flex",flexWrap:"wrap",gap:10,alignItems:"center"}}>{["Create profile","Pick strengths","Open assignment","Form team","Agree tasks","Check in","Reflect privately"].map((t,i)=><React.Fragment key={t}>{i>0&&<span aria-hidden style={{color:ACCENT}}>→</span>}<Pill solid={i===3||i===4}>{t}</Pill></React.Fragment>)}</div>
    </div>
  </Section>;
}
function Feature({title,insight,decision,why,images,iteration}) {
  return <article style={{marginTop:"clamp(38px,6vw,72px)"}}>
    <div style={{display:"flex",flexWrap:"wrap",gap:10,alignItems:"center",marginBottom:12}}><h3 style={{...h3,fontSize:"clamp(21px,2.5vw,30px)",margin:0}}>{title}</h3><Pill solid={iteration==="Portfolio iteration"}>{iteration}</Pill></div>
    <Grid cols={3}>
      <div><Kicker>Research insight</Kicker><p style={body}>{insight}</p></div>
      <div><Kicker>Design decision</Kicker><p style={body}>{decision}</p></div>
      <div><Kicker>Intended outcome</Kicker><p style={body}>{why}</p></div>
    </Grid>
    <div style={{...panel,marginTop:22,padding:"clamp(14px,2.4vw,28px)"}}><PhoneRow>{images.map(([id,label])=><Phone key={id} src={screen(id)} label={label} w={250}/>)}</PhoneRow>{images.length>3&&<p style={{...body,fontSize:12,marginTop:10}}>Scroll horizontally to explore the flow. Click a screen to view it full-size.</p>}</div>
  </article>;
}
function Solution() {
  const flows=[
    {title:"Onboarding: understand who you are working with",iteration:"Original + portfolio iteration",insight:"Students described skill mismatches, unreliable teammates and uncertainty about group composition.",decision:"Introduce the purpose of TapIn, verify a college account and collect basic profile information and self-selected strengths. Strengths are editable, not permanent labels.",why:"Students have context about each other before the work begins.",images:[["intro-team","Understand teammates"],["intro-work","Share the work"],["intro-grow","Reflect and grow"],["onboarding-account","Create account"],["onboarding-verify","Verify email"],["onboarding-signup","Profile details"],["onboarding-strengths","Select strengths"]]},
    {title:"Team formation: make the recommendation explainable",iteration:"Original + portfolio iteration",insight:"Both solo and team-oriented participants preferred some control over teammate selection, especially around skill and dedication.",decision:"Show the project's missing skills next to a classmate's self-identified strengths. Invite people manually or accept the suggestion, with consent to join.",why:"Explain why a match is suggested, without pretending to predict chemistry or work ethic.",images:[["community","Community"],["team-match","Why Arpit?"],["add-team-2","Choose teammates"],["team-invitations","Invitation status"]]},
    {title:"Shared project space: context before coordination",iteration:"Original + portfolio iteration",insight:"Frustration often came from different pacing, unclear responsibilities and scattered communication.",decision:"Keep assignment details, materials, teammates and the conversation in one project space. The example assignment, Visual Narratives, is teacher-assigned group work; a Classroom link is a concept, not an implemented integration.",why:"Reduce context switching and make the academic project distinct from social chats.",images:[["home","Home"],["projects","Project list"],["project-details-1","Import or create brief"],["ongoing-project","Assignment details"],["group-chat","Dedicated team chat"]]},
    {title:"Work in progress: give everyone a role",iteration:"Portfolio iteration",insight:"A few students compensated for others by taking over, while others waited for direction.",decision:"Let students define tasks and skills, see owners and progress, and propose a role match that a teammate can accept or change. A check-in offers a way to ask for help or draft an idea before sharing it.",why:"Move contribution from vague expectations to clear, negotiable responsibilities without surveillance or permanent roles.",images:[["task-board","Team progress"],["task-assign","Skill-based suggestion"],["task-detail","Task update"],["team-checkin","Team check-in"]]},
    {title:"Icebreakers: lower the threshold to speak up",iteration:"Original + portfolio iteration",insight:"Trust and shared enjoyment made collaboration easier; quieter teammates often needed direct encouragement.",decision:"Offer optional low-pressure games, including Guess the Liar. The expanded flow demonstrates a lobby, individual prompts, discussion, voting and a round result.",why:"Make initial interaction less intimidating without turning participation into a grade or assuming games alone solve conflict.",images:[["icebreakers","Games catalogue"],["guess-the-liar","Rules"],["game-lobby","Join the game"],["game-prompt","Answer privately"],["game-vote","Discuss and vote"],["game-result","Round result"]]},
    {title:"Reflection: feedback for growth, not public judgment",iteration:"Original + portfolio iteration",insight:"Students worried that effort could be ignored or unequally recognised.",decision:"After a project, students reflect on their contribution and privately rate observable teammate behaviours on a clear scale, with a not-enough-evidence option. A confirmation screen shows remaining feedback.",why:"Make reflection a habit while reducing the pressure to judge friends publicly.",images:[["personal-contribution","Self-reflection"],["peer-feedback","Anonymous feedback"],["peer-feedback-2","Feedback continued"],["feedback-submitted","Submitted state"]]},
    {title:"Personal profile: accountability without a leaderboard",iteration:"Original + portfolio iteration",insight:"Students valued ownership and recognition, but social trust could be damaged by subjective performance judgments.",decision:"Detailed feedback and analytics are private to the recipient. Other students see only shared profile information and self-selected strengths. Milestone badges recognise participation, revisiting strengths and reflection rather than a public numerical rank.",why:"Enable development without creating a permanent reputation score.",images:[["peer-profile","Public profile"],["profile","Own profile"],["private-analytics","Private feedback summary"],["achievements","Milestones"]]},
  ];
  return <Section id="solution">
    <Heading n="07" label="design decisions" title="designing for participation, not just productivity"/>
    <P>Each feature is connected to an observed behaviour and a proposed design response. The later iteration expands the original prototype to make the collaboration journey more complete; the intended outcomes remain hypotheses.</P>
    {flows.map(f=><Feature key={f.title} {...f}/>)}
  </Section>;
}
function Trust() {
  return <Section id="trust">
    <Heading n="08" label="trust & safety" title="what happens when feedback is unfair?"/>
    <P>The original concept used peer feedback to build personal analytics. During the portfolio iteration I refined this into a private, descriptive summary of observable behaviours. Ratings contribute to the recipient's aggregated feedback after each completed project; they are not grades, verified skills or a public reputation score.</P>
    <Grid>
      {[["Private by default","Detailed results are available only to the recipient; other students see self-identified strengths they choose to share."],["Context, not personality","Ask about observable actions and allow 'not enough evidence' rather than forcing a rating."],["Reduce retaliation and manipulation","Proposed safeguards: once per teammate per completed project, no self-rating, simultaneous release after a response window, and a minimum of three usable ratings before sharing an aggregate."],["A safety net for unusual feedback","Allow a student to flag abusive or unusual ratings for review. Do not silently discard low scores or claim an anti-abuse system can guarantee fairness."],["Transparent matching","Initial recommendations could use a simple overlap between declared strengths and project skill gaps. An ML model is not necessary for this prototype and was not developed."],["Badges without competition","Illustrative milestones draw on completed projects, maintaining a strengths profile and reflective behaviour; exact badge criteria are not validated."]].map(([t,b])=><article key={t} style={panel}><h3 style={h3}>{t}</h3><p style={body}>{b}</p></article>)}
    </Grid>
    <P style={{marginTop:24}}>Anonymity in small groups is inherently limited: even three responses may allow people to infer a reviewer. These safeguards are design proposals and would require testing, privacy review and accessible reporting before implementation.</P>
  </Section>;
}
function Sources() {
  return <Section id="sources">
    <Kicker>Research references</Kicker>
    <P>Primary research informed most decisions. The original workshop also referenced the following supplementary materials.</P>
    <ul style={{...body,paddingLeft:20}}>{[["Psychology: Research and Review — teamwork research","https://prc.springeropen.com/articles/10.1186/s41155-022-00207-1"],["Carnegie Mellon — benefits of group projects","https://www.cmu.edu/teaching/designteach/design/instructionalstrategies/groupprojects/benefits.html"],["Edutopia — strategies to deepen student collaboration","https://www.edutopia.org/article/5-strategies-deepen-student-collaboration-mary-burns/"],["University of Waterloo — teamwork skills","https://uwaterloo.ca/centre-for-teaching-excellence/catalogs/tip-sheets/teamwork-skills-being-effective-group-member"]].map(([l,u])=><li key={u}><a href={u} target="_blank" rel="noreferrer" style={{color:ACCENT}}>{l} ↗</a></li>)}</ul>
  </Section>;
}
function Reflection() {
  return <Section id="reflection">
    <Heading n="09" label="reflection" title="what i learned, and what remains untested"/>
    <KeyLearning theme={THEME} quote="the constraint was the point.">Two weeks meant moving quickly from interview insights to a high-fidelity concept. The project pushed me to think about why people disengage, take over or hold back, rather than treating unequal participation as a purely organisational problem.</KeyLearning>
    <Grid>
      <div style={panel}><h3 style={h3}>Feedback received</h3><p style={body}>I presented the concept to a few professors and classmates. Their response to the concept was encouraging and they suggested developing it further. This was informal critique, not a structured usability study.</p></div>
      <div style={panel}><h3 style={h3}>What I would test next</h3><p style={body}>Ask real student teams to use the team recommendation, task assignment, icebreaker and reflection flows. Observe whether people understand why they were matched, how to ask for help and whether feedback feels useful and safe. I would then compare participation patterns across a project, rather than claim improved outcomes today.</p></div>
    </Grid>
    <div style={{marginTop:30}}><a href="https://www.figma.com/design/98ES5atyfWhbdRsKv8EawC/TapIn?node-id=609-1679" target="_blank" rel="noreferrer" style={{color:ACCENT,fontWeight:600}}>Explore the editable design and refined screens ↗</a></div>
  </Section>;
}
export default function TapIn() {
  return <main style={{background:PAPER,minHeight:"100vh",overflowX:"clip"}}>
    <Nav/>
    <CaseLayout theme={THEME} name="tapin" meta={META} sections={SECTIONS} header={<Title/>} top={100}>
      <Overview/><ThreadRule/><Primary/><Affinity/><Personas/><ThreadRule/><Competitors/><Architecture/><ThreadRule/><Solution/><Trust/><Sources/><ThreadRule/><Reflection/>
    </CaseLayout>
    <div style={{height:"clamp(60px,8vw,110px)"}}/><SiteFooter tint={ACCENT} heading="let's tap in"/>
  </main>;
}
