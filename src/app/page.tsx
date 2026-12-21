import Image from "next/image";

import Project from "@/components/project";
import "./portfolio.css";

import { FiCode, FiDatabase, FiCpu } from "react-icons/fi";
import Header from "@/components/PortfolioHeader";

function Robot(){
  return <div className="orbit" aria-hidden="true">
    <div className="bot">
      <div className="neck"/><div className="bodyShell"><i/></div>
      <div className="helmet">
        <i className="ear"/><i className="ear rightEar"/>
        <div className="glass"><i/><i/></div>
        <div className="vents"/>
      </div>
    </div>
  </div>;
}

const repos = [
  ["AZINCO","Python","Accounting software that brings bookkeeping and tax preparation into one workflow."],
  ["Hackathon-03","Kubernetes · MCP","LearnFlow uses reusable skills and MCP code execution to support AI tutoring on Kubernetes."],
  ["class21-mcp-library-agent","Python · Claude","A library server that connects Claude to MCP tools through LiteLLM and the OpenAI Agents SDK."],
  ["TheAgentFactory-MCQs","TypeScript","An exam practice app for learners studying the AgentFactory curriculum."],
  ["DevOps-2026","Shell","The engineering track behind my 36-week DevOps dashboard."],
  ["KSoR-handbook","JavaScript","The source for my online handbook, organized for topic-by-topic reading."]
];

export default function Home() {
  return <main className="portfolio" id="home">
    <Header/>
    <section className="wrap intro">
      <div>
        <small>Hi, I’m based in Karachi, Pakistan</small>
        <h1><span className="firstName">Syeda</span><br/><em>Gulzar Bano.</em></h1>
        <div className="roleLine">Forward Deployed Engineer (FDE) &amp; AI Engineer</div>
        <p>I build web apps that help people learn and get things done, from a Python tutor to a chatbot that manages your to-do list.</p>
        <div className="actions"><a className="pill" href="#project">Explore projects ↓</a><a href="/Syeda_Gulzar_Bano_Resume.pdf" download>Download CV ↓</a></div>
      </div>
      <Robot/>
    </section>
    <section id="about" className="wrap">
      <Image className="bioPhoto" src="/clean-img.jpg" width={170} height={170} alt="Syeda Gulzar Bano"/>
      <small>01 / About me</small>
      <h2>From databases to <em>AI tutors.</em></h2>
      <p>I studied computer science and earned my Oracle DBA certification before joining the IT department as an intern at the State Bank of Pakistan. At GIAIC, I continued into web development and AI. Today I use those skills to turn technical lessons into tools people can practice with.</p>
      <div id="skill">
        <div><FiCode/><h3>Frontend</h3><p>Next.js, React, TypeScript, Tailwind CSS</p></div>
        <div><FiDatabase/><h3>Backend &amp; data</h3><p>Python, FastAPI, Node.js, Oracle, PostgreSQL</p></div>
        <div><FiCpu/><h3>AI &amp; deployment</h3><p>OpenAI Agents SDK, RAG, Docker, Kubernetes</p></div>
      </div>
    </section>
    <Project/>
    <section id="github" className="wrap">
      <small>03 / On GitHub</small>
      <h2>Behind the <em>projects.</em></h2>
      <div className="workGrid">{repos.map(([name,language,description])=>
        <a key={name} href={"https://github.com/Syedabanog-1/"+name} target="_blank" rel="noopener noreferrer">
          <small>{language}</small><h3>{name} ↗</h3><p>{description}</p>
        </a>)}</div>
      <div className="actions"><a className="pill" href="https://github.com/Syedabanog-1?tab=repositories">Browse repositories ↗</a></div>
    </section>
    <section id="experience" className="wrap">
      <small>04 / Experience &amp; education</small>
      <h2>How I <em>got here.</em></h2>
      <article><small>Since February 2024</small><h3>GIAIC · Applied AI and web development</h3><p>My coursework and hackathons have taken me from TypeScript interfaces to Python agents, retrieval and cloud deployment.</p></article>
      <article><small>Jan 2016 – Jul 2022</small><h3>Design-o-Tech Consulting Engineers · E-Document Controller</h3><p>I managed engineering records, audited document revisions and trained document control clerks.</p></article>
      <article><small>Dec 2002 – Mar 2003</small><h3>State Bank of Pakistan · IT Department Intern</h3><p>I worked on the Salary and Advances modules of the payroll system, helping analyze workflows and develop reports.</p></article>
      <article><small>Education</small><h3>Computer Science graduate</h3><p>My computer science background informs how I design data models, APIs and the interfaces that connect them.</p></article>
    </section>
    <footer id="Contact" className="wrap">
      <small>05 / Contact</small><h2>Let’s <em>talk.</em></h2>
      <div className="actions">
        <a className="pill" href="mailto:syedagulzarbano@gmail.com">Email me ↗</a>
        <a href="https://wa.me/923363893198">WhatsApp ↗</a><a href="https://github.com/Syedabanog-1">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/gulzar-bano-syeda-b3b7b1230">LinkedIn ↗</a>
        <a href="https://x.com/SyedaGulzarBano">X ↗</a>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  </main>;
}
