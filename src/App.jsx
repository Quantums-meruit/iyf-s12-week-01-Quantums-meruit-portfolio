import { useState } from "react";
import { NavLink, Route, Routes, useLocation } from "react-router-dom";

const EMAIL = "jkinyanjui@gmail.com";
const PHONE_DISPLAY = "0794074067";
const PHONE_LINK = "+254794074067";
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || "";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

function Brand() {
  return <NavLink className="brand" to="/" aria-label="Joseph Kinyanjui, home"><span className="brand-mark">J<span>.</span></span><span>joseph<span className="brand-period">.</span></span></NavLink>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const close = () => setOpen(false);
  return <header className="site-header">
    <nav className="nav shell" aria-label="Main navigation">
      <Brand />
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation menu" : "Open navigation menu"}><span></span><span></span></button>
      <div id="primary-navigation" className={`nav-menu ${open ? "is-open" : ""}`}>
        <NavLink onClick={close} to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
        <NavLink onClick={close} to="/about" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
        <NavLink onClick={close} to="/projects" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Projects</NavLink>
        <NavLink onClick={close} to="/contact" className={({isActive}) => isActive ? "nav-contact active" : "nav-contact"}>Let's talk <Arrow diagonal /></NavLink>
      </div>
    </nav>
    <span className="route-announcer sr-only" aria-live="polite">{location.pathname.slice(1) || "Home"} page</span>
  </header>;
}

function Footer() {
  return <footer className="footer"><div className="shell footer-inner"><Brand /><p>Designed with curiosity. © {new Date().getFullYear()} Joseph Kinyanjui.</p><a className="back-top" href="#top">Back to top ↑</a></div></footer>;
}

function Eyebrow({children}) { return <p className="eyebrow">{children}</p>; }

function CodeArtwork() {
  return <div className="art-stage" aria-hidden="true">
    <div className="art-orbit orbit-a"></div><div className="art-orbit orbit-b"></div>
    <div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✳</div>
    <div className="code-card">
      <div className="code-top"><div className="window-dots"><i></i><i></i><i></i></div><span>joseph.dev / profile.js</span><b>JS</b></div>
      <div className="code-body">
        <div><span className="line-no">01</span><span className="syntax-purple">const</span> <span className="syntax-white">developer</span> = &#123;</div>
        <div><span className="line-no">02</span>&nbsp;&nbsp;name: <span className="syntax-green">"Joseph"</span>,</div>
        <div><span className="line-no">03</span>&nbsp;&nbsp;location: <span className="syntax-green">"Nairobi, KE"</span>,</div>
        <div><span className="line-no">04</span>&nbsp;&nbsp;focus: [</div>
        <div><span className="line-no">05</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">"building useful things"</span>,</div>
        <div><span className="line-no">06</span>&nbsp;&nbsp;&nbsp;&nbsp;<span className="syntax-green">"learning every day"</span></div>
        <div><span className="line-no">07</span>&nbsp;&nbsp;],</div>
        <div><span className="line-no">08</span>&nbsp;&nbsp;status: <span className="syntax-green">"in progress"</span></div>
        <div><span className="line-no">09</span>&#125;;</div>
      </div>
      <div className="code-bottom"><span><i></i> ALL SYSTEMS CURIOUS</span><span>UTF—8</span></div>
    </div>
    <div className="float-label label-one"><span>01</span> THINK</div>
    <div className="float-label label-two"><span>02</span> BUILD</div>
  </div>;
}

function Home() {
  return <>
    <main id="main">
      <section className="hero shell">
        <div className="hero-copy">
          <Eyebrow><span className="availability-dot"></span> SOFTWARE ENGINEER IN PROGRESS · NAIROBI, KE</Eyebrow>
          <h1>Curious mind.<br />Practical <span className="highlight">builder.</span></h1>
          <p className="hero-lead">Hey, I'm <strong>Joseph Kinyanjui</strong>. I'm learning to turn ideas and real-world problems into clear, useful digital experiences — one project at a time.</p>
          <div className="hero-actions"><NavLink className="button button-primary" to="/projects">Explore my work <Arrow diagonal /></NavLink><NavLink className="button button-secondary" to="/about">Get to know me</NavLink></div>
          <div className="hero-footnote"><span className="tiny-rule"></span> LEARN WITH INTENTION. BUILD WITH PURPOSE.</div>
        </div>
        <CodeArtwork />
        <div className="hero-index" aria-hidden="true">01 / 04</div>
      </section>
      <section className="ticker" aria-label="Current learning focus"><div className="shell ticker-inner"><span>WHAT I'M EXPLORING</span><p>Frontend engineering <b>✳</b> JavaScript <b>✳</b> React <b>✳</b> APIs & backend <b>✳</b> Collaborative builds</p></div></section>
      <section className="section shell intro-section">
        <div className="section-kicker"><Eyebrow>01 — A QUICK INTRO</Eyebrow><span className="section-index">THE PERSON BEHIND THE SCREEN</span></div>
        <div className="intro-grid"><h2>Learning the craft.<br /><span className="muted">Growing through the work.</span></h2><div><p className="body-copy">I enjoy understanding how things work, breaking complex problems into smaller steps, and seeing an idea become something people can use. My journey is grounded in structured learning, practice, feedback, and collaboration.</p><NavLink className="text-link" to="/about">More about my journey <Arrow /></NavLink></div></div>
      </section>
      <section className="section work-preview"><div className="shell"><div className="section-heading-row"><div><Eyebrow>02 — SELECTED WORK</Eyebrow><h2>Built while <span className="highlight">learning.</span></h2></div><NavLink className="text-link" to="/projects">View all projects <Arrow /></NavLink></div>
        <article className="featured-project"><div className="project-graphic community-graphic" aria-label="Abstract CommunityHub-inspired geometric artwork"><div className="graphic-grid"></div><div className="graphic-ring ring-one"></div><div className="graphic-ring ring-two"></div><div className="graphic-monogram">C<span>H</span></div><span className="graphic-caption">COMMUNITY / CONNECTION / CODE</span></div><div className="featured-details"><span className="project-label">TEAM PROJECT · FULL-STACK</span><h3>CommunityHub</h3><p>A collaborative community platform focused on bringing people together through user profiles, posts, and conversations. Built with a team as a practical full-stack learning experience.</p><div className="tag-row"><span>React</span><span>Node.js</span><span>Express</span><span>MongoDB</span></div><a className="text-link" href="https://github.com/Quantums-meruit/iyf-s12-communityhub-team-Quantums-meruit" target="_blank" rel="noreferrer">Explore team repository <Arrow diagonal /></a></div></article>
      </div></section>
      <section className="closing-band"><div className="shell closing-inner"><div><Eyebrow>HAVE AN IDEA OR OPPORTUNITY?</Eyebrow><h2>Let's make it<br />worth building.</h2></div><NavLink className="button button-dark" to="/contact">Start a conversation <Arrow diagonal /></NavLink><span className="closing-mark" aria-hidden="true">J.</span></div></section>
    </main>
  </>;
}

const skills = [
  ["01","Web foundations","HTML · CSS · Responsive design"],
  ["02","Programming","JavaScript · DOM · Problem solving"],
  ["03","Frontend","React · React Router · Vite"],
  ["04","Backend foundations","Node.js · Express · REST APIs"],
  ["05","Data & tooling","MongoDB · Git · GitHub"],
  ["06","Engineering habits","Debugging · Accessibility · Testing"]
];

function PageIntro({eyebrow,title,accent,description}) {
  return <section className="page-intro shell"><Eyebrow>{eyebrow}</Eyebrow><h1>{title} <span className="highlight">{accent}</span></h1><p>{description}</p></section>;
}

function About() {
  return <main id="main">
    <PageIntro eyebrow="A LITTLE CONTEXT" title="The person behind" accent="the commits." description="I'm Joseph — a curious learner working towards becoming a thoughtful, capable software engineer." />
    <section className="section shell about-grid"><aside className="profile-art"><div className="profile-monogram">J<span>.</span></div><div className="profile-orbit"></div><p>STAY CURIOUS.<br />KEEP SHIPPING.</p><span className="profile-location">NAIROBI, KENYA · EAT</span></aside><div className="about-copy"><Eyebrow>MY APPROACH</Eyebrow><h2>Progress is built<br /><span className="muted">one iteration at a time.</span></h2><p className="body-copy">My software development journey is about learning the fundamentals properly and applying them in practical work. I like understanding why something works, not just making it work.</p><p className="body-copy">I'm strengthening my frontend and software engineering foundations through structured study, hands-on exercises, and collaborative projects. I value clear code, useful interfaces, accessibility, and the discipline of finishing what I start.</p><div className="learning-note"><span>MY CURRENT RULE</span><strong>Understand it. Build it. Explain it. Improve it.</strong></div></div></section>
    <section className="section skills-section"><div className="shell"><div className="section-heading-row"><div><Eyebrow>WHAT I'M DEVELOPING</Eyebrow><h2>My learning <span className="highlight">toolkit.</span></h2></div><p className="section-aside">A work in progress — not a claim of mastery.</p></div><div className="skills-grid">{skills.map(([number,title,items])=><article className="skill-card" key={number}><span>{number}</span><h3>{title}</h3><p>{items}</p></article>)}</div></div></section>
    <section className="section shell journey-section"><Eyebrow>THE JOURNEY SO FAR</Eyebrow><h2>Learning by <span className="muted">doing.</span></h2><div className="journey-list"><article><span>FOUNDATIONS</span><div><h3>Understanding the web</h3><p>Building a base in semantic HTML, CSS, JavaScript, responsive layouts, and accessibility.</p></div></article><article><span>PRACTICE</span><div><h3>Turning concepts into projects</h3><p>Applying ideas through exercises, debugging, small builds, and consistent revision.</p></div></article><article><span>COLLABORATION</span><div><h3>Working as a team</h3><p>Learning shared workflows, Git branches, pull requests, API contracts, and integration through team projects.</p></div></article></div></section>
  </main>;
}

const projects = [
  {number:"01",type:"COLLABORATIVE · FULL-STACK",status:"TEAM BUILD",name:"CommunityHub",description:"A team-built community platform focused on user accounts, profiles, posts, and comments. A practical exercise in connecting a React frontend to a Node.js and Express API with MongoDB.",tags:["React","Node.js","Express","MongoDB"],href:"https://github.com/Quantums-meruit/iyf-s12-communityhub-team-Quantums-meruit",link:"View team repository",art:"community"},
  {number:"02",type:"PERSONAL · FRONTEND",status:"PORTFOLIO",name:"Personal portfolio",description:"This website — refreshed as a React application to present my learning journey, selected work, and ways to get in touch.",tags:["React","Vite","React Router","CSS"],href:"https://github.com/Quantums-meruit/iyf-s12-week-01-Quantums-meruit-portfolio",link:"View source code",art:"portfolio"},
  {number:"03",type:"ONGOING · PRACTICE",status:"IN PROGRESS",name:"Learning lab",description:"Small exercises and experiments that strengthen JavaScript, DOM manipulation, responsive layouts, debugging, and clean coding habits.",tags:["JavaScript","DOM","CSS"],href:"https://github.com/Quantums-meruit",link:"Explore GitHub",art:"learning"}
];

function ProjectArtwork({type}) {
  if(type==="community") return <div className="project-art project-art-community" aria-hidden="true"><div className="graphic-grid"></div><div className="graphic-ring ring-one"></div><div className="graphic-monogram">C<span>H</span></div></div>;
  if(type==="portfolio") return <div className="project-art project-art-portfolio" aria-hidden="true"><div className="mini-browser"><div><i></i><i></i><i></i></div><b>J.</b><span></span><span></span><span></span></div></div>;
  return <div className="project-art project-art-learning" aria-hidden="true"><span>01&nbsp; LEARN</span><span>02&nbsp; BUILD</span><span>03&nbsp; REFINE</span></div>;
}

function Projects() {
  return <main id="main"><PageIntro eyebrow="A FEW THINGS I'VE BEEN WORKING ON" title="Selected" accent="work." description="A growing collection of practical projects, experiments, and collaborative builds. I share what is real, what is in progress, and what I've learned along the way." />
    <section className="section shell projects-list"><div className="project-list-top"><Eyebrow>PROJECT INDEX</Eyebrow><span>03 ENTRIES · ALWAYS EVOLVING</span></div>{projects.map(p=><article className="project-row" key={p.number}><ProjectArtwork type={p.art}/><div className="project-row-content"><div className="project-row-meta"><span>{p.number} / {p.type}</span><b>{p.status}</b></div><h2>{p.name}</h2><p>{p.description}</p><div className="tag-row">{p.tags.map(t=><span key={t}>{t}</span>)}</div><a className="text-link" href={p.href} target="_blank" rel="noreferrer">{p.link} <Arrow diagonal /></a></div></article>)}</section>
    <section className="closing-band"><div className="shell closing-inner"><div><Eyebrow>GOOD WORK STARTS WITH A CONVERSATION</Eyebrow><h2>Have something<br />in mind?</h2></div><NavLink className="button button-dark" to="/contact">Get in touch <Arrow diagonal /></NavLink><span className="closing-mark" aria-hidden="true">J.</span></div></section>
  </main>;
}

function Contact() {
  const [form,setForm] = useState({name:"",email:"",subject:"",message:""});
  const [status,setStatus] = useState({kind:"",message:""});
  const [sending,setSending] = useState(false);
  const update = (event) => setForm(current=>({...current,[event.target.name]:event.target.value}));
  async function submit(event) {
    event.preventDefault();
    setStatus({kind:"",message:""});
    if(!FORMSPREE_ENDPOINT) {
      const subject = encodeURIComponent(form.subject || `Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      setStatus({kind:"info",message:"Your email app is opening with your message ready. If it doesn't open, email me directly using the address on this page."});
      return;
    }
    setSending(true);
    try {
      const response = await fetch(FORMSPREE_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({...form,_subject:form.subject || `Portfolio message from ${form.name}`})});
      if(!response.ok) throw new Error("The message could not be sent right now.");
      setForm({name:"",email:"",subject:"",message:""});
      setStatus({kind:"success",message:"Thanks — your message has been sent. I'll get back to you as soon as I can."});
    } catch {
      setStatus({kind:"error",message:"I couldn't send that message just now. Please try again or email me directly."});
    } finally { setSending(false); }
  }
  return <main id="main"><PageIntro eyebrow="MY INBOX IS OPEN" title="Let's start a" accent="conversation." description="Have a question, an idea, or an opportunity to collaborate? Send a note — I'd be glad to hear from you." />
    <section className="section shell contact-layout"><div className="contact-main"><Eyebrow>DROP ME A LINE</Eyebrow><h2>Tell me what<br /><span className="muted">you're thinking.</span></h2><p className="body-copy">Use the form to send a message, or reach me directly through email or phone. No complicated process.</p>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-pair"><label>Your name<input name="name" autoComplete="name" required maxLength="80" value={form.name} onChange={update} placeholder="Jane Doe" /></label><label>Your email<input name="email" type="email" autoComplete="email" required maxLength="160" value={form.email} onChange={update} placeholder="jane@example.com" /></label></div>
        <label>Subject<input name="subject" required maxLength="120" value={form.subject} onChange={update} placeholder="What's this about?" /></label>
        <label>Your message<textarea name="message" required minLength="10" maxLength="5000" rows="5" value={form.message} onChange={update} placeholder="A little context goes a long way..." /></label>
        <div className="form-submit-row"><button className="button button-primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"} <Arrow diagonal /></button><span>I'll only use your details to reply.</span></div>
        <p className={`form-status ${status.kind}`} role="status" aria-live="polite">{status.message}</p>
      </form>
    </div><aside className="contact-aside"><div className="contact-card"><Eyebrow>DIRECT CONTACT</Eyebrow><div className="contact-item"><span>EMAIL</span><a href={`mailto:${EMAIL}`}>{EMAIL} <Arrow diagonal /></a></div><div className="contact-item"><span>PHONE / WHATSAPP</span><a href={`tel:${PHONE_LINK}`}>{PHONE_DISPLAY} <Arrow diagonal /></a></div><div className="contact-item"><span>LOCATION</span><strong>Nairobi, Kenya · EAT (UTC+3)</strong></div><div className="contact-item"><span>ELSEWHERE</span><div className="social-row"><a href="https://github.com/Quantums-meruit" target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a><a href="https://linkedin.com/in/jkinyanjui" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div></div></div><div className="aside-note"><span>✳</span><p>Curious about a collaboration? I'm always happy to talk through an idea.</p></div></aside></section>
  </main>;
}

export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><div id="top"><Header /><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/projects" element={<Projects/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes><Footer /></div></>;
}