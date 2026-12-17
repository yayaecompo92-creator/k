import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Shield,
  Terminal,
  X,
} from "lucide-react";

const skills = [
  { title: "Cybersécurité", icon: Shield, tone: "lime", tags: ["CVE", "Pentest", "OWASP", "OSINT", "OPSEC", "Active Directory"] },
  { title: "Réseaux & systèmes", icon: Network, tone: "blue", tags: ["Linux", "Windows", "Wireshark", "Nmap", "SSH", "Wi-Fi / MITM"] },
  { title: "Sécurité web", icon: Terminal, tone: "violet", tags: ["XSS", "CSRF", "SSRF", "SQLi", "XXE", "IDOR", "Burp Suite"] },
  { title: "Développement", icon: Github, tone: "orange", tags: ["Python", "C / C++", "Java", "TypeScript", "React", "Node.js", "API REST"] },
];

const projects = [
  { number: "01", title: "Portail client web", client: "Agelio · 2026—2027", description: "Pilotage et participation au développement d’un portail pour consulter l’historique des achats, gérer les licences et accéder aux clés de licence, avec prise en compte de la sécurité applicative.", tags: ["Chef de projet", "Web", "Sécurité applicative"] },
  { number: "02", title: "Outils cyber & réseau", client: "Projet personnel", description: "Développement en C++ d’un chatbot, d’un outil de laboratoire pour l’analyse des événements clavier et d’un scanner de ports inspiré de Nmap, avec sockets et protocoles réseau.", tags: ["C++", "Sockets", "Réseaux", "Lab"] },
  { number: "03", title: "ESP32 Marauder", client: "Projet personnel", description: "Prototype portable d’expérimentation et d’audit autour du Wi-Fi, Bluetooth, radiofréquence et NFC/RFID, avec écran intégré et composants embarqués.", tags: ["ESP32", "Embarqué", "Wi-Fi", "RFID"] },
];

const timeline = [
  { year: "2024 — en cours", title: "Cycle ingénieur informatique", place: "Polytech Nantes · Réseaux & Sécurité", detail: "4e année actuellement · 5e année visée en apprentissage" },
  { year: "2022 — 2024", title: "Classes préparatoires scientifiques", place: "MPSI puis MP · Nantes", detail: "Formation scientifique solide et méthode de résolution" },
];

const experiences = [
  ["Depuis 2023", "Analyste OSINT", "Recherches sourcées, vérification d’informations publiques et analyse de présence numérique dans un cadre confidentiel et autorisé."],
  ["Depuis 2023", "Technicien réparation mobile & informatique", "Diagnostic et réparation de smartphones et appareils informatiques pour des particuliers et des professionnels."],
  ["2023 — 2025", "Assistant technicien réseau", "Diagnostic et préparation de smartphones, installation de systèmes d’exploitation et maintenance matérielle."],
];

function SectionLabel({ index, eyebrow, title, intro }: { index: string; eyebrow: string; title: string; intro?: string }) {
  return <div className="section-heading"><span className="section-index">{index}</span><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{intro && <p className="section-intro">{intro}</p>}</div></div>;
}

type TerminalLine = { type: "command" | "output"; text: string };

const terminalResponses: Record<string, string[]> = {
  help: ["Commandes disponibles:", "  whoami     afficher le profil", "  skills     afficher les compétences", "  projects   afficher les projets", "  contact    ouvrir le canal de contact", "  cv         télécharger le CV", "  clear      nettoyer la console"],
  whoami: ["W1sd3", "Étudiant ingénieur informatique", "Réseaux & Cybersécurité — Polytech Nantes"],
  skills: ["CVE · Pentest · OWASP · OSINT", "Nmap · Wireshark · Burp Suite", "Python · C++ · TypeScript · React"],
  projects: ["01 / Portail client web — Agelio", "02 / Outils cyber & réseau — C++", "03 / ESP32 Marauder — sécurité embarquée"],
  contact: ["Canal ouvert: yahyaprepampsi23@gmail.com", "Nantes · France · Disponible pour 2027—2028"],
};

function TypingText({ text }: { text: string }) {
  const [visibleText, setVisibleText] = useState("");
  useEffect(() => {
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleText(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 16);
    return () => window.clearInterval(timer);
  }, [text]);
  return <span>{visibleText}</span>;
}

function InteractiveTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: "output", text: "secure session initialized" },
    { type: "output", text: "type 'help' to list available commands" },
  ]);
  const [command, setCommand] = useState("");

  function executeCommand(event: React.FormEvent) {
    event.preventDefault();
    const normalized = command.trim().toLowerCase();
    if (!normalized) return;
    if (normalized === "clear") {
      setLines([]);
      setCommand("");
      return;
    }
    if (normalized === "cv") {
      window.open("/cv_pro.pdf", "_blank", "noopener,noreferrer");
    }
    const output = terminalResponses[normalized] ?? [`command not found: ${normalized}`, "type 'help' to list available commands"];
    setLines((current) => [...current, { type: "command", text: `$ ${normalized}` }, ...output.map((text) => ({ type: "output" as const, text }))]);
    setCommand("");
  }

  return <div className="interactive-terminal"><div className="terminal-history" aria-live="polite">{lines.map((line, index) => <p key={`${line.text}-${index}`} className={line.type}>{line.type === "command" ? line.text : <TypingText text={line.text} />}</p>)}</div><form onSubmit={executeCommand} className="terminal-input-row"><span className="prompt">$</span><input value={command} onChange={(event) => setCommand(event.target.value)} aria-label="Commande terminal" autoComplete="off" spellCheck={false} placeholder="type a command..." /><span className="cursor">_</span></form></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar"><a href="#top" className="brand" onClick={closeMenu}><span className="brand-mark">W1<span>+</span></span><span><strong>W1SD3</strong><small>/ SECURITY.LOG</small></span></a>
        <button className="menu-toggle" aria-label="Ouvrir le menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}><a href="#about" onClick={closeMenu}>Profil</a><a href="#skills" onClick={closeMenu}>Compétences</a><a href="#projects" onClick={closeMenu}>Projets</a><a href="#journey" onClick={closeMenu}>Parcours</a><a href="#contact" className="nav-cta" onClick={closeMenu}>Contact <ArrowUpRight size={15} /></a></nav>
      </header>

      <main id="top">
        <section className="hero page-section">
          <div className="hero-copy"><div className="status-line"><span className="status-dot" /> DISPONIBLE POUR UNE ALTERNANCE · 2027—2028</div><p className="hero-kicker">W1sd3 · Étudiant ingénieur informatique — Réseaux & Cybersécurité</p><h1>Observer.<br /><em>Comprendre.</em><br />Sécuriser.</h1><p className="hero-text">Je construis des solutions robustes à l’intersection des réseaux, de la sécurité applicative et du développement logiciel.</p><div className="hero-actions"><a href="#contact" className="button button-primary">Parlons de votre besoin <ArrowUpRight size={16} /></a><a href="/cv_pro.pdf" download className="button button-ghost"><Download size={16} /> Télécharger le CV</a></div><div className="hero-meta"><span><MapPin size={15} /> Nantes, France</span><span><span className="tiny-signal" /> Mobilité Nantes · Paris · Télétravail</span></div></div>
          <div className="terminal-card"><div className="terminal-top"><span><i className="terminal-dot red" /><i className="terminal-dot yellow" /><i className="terminal-dot green" /></span><span>yahya@lab:~</span><span>● LIVE</span></div><InteractiveTerminal /><div className="terminal-footer">LAB ENVIRONMENT <span>•</span> AUTHORIZED RESEARCH ONLY</div></div>
        </section>

        <section id="about" className="page-section about-section"><SectionLabel index="01" eyebrow="Profil" title="Une culture scientifique, un réflexe sécurité." intro="De la prépa scientifique aux laboratoires de cybersécurité, j’apprends à raisonner en systèmes : comprendre le fonctionnement, repérer les failles, documenter et corriger." /><div className="about-grid"><div className="quote-block"><span className="quote-mark">“</span><p>La sécurité commence par une bonne compréhension de ce que l’on cherche à protéger.</p><span className="quote-author">— APPROCHE PERSONNELLE</span></div><div className="about-facts"><div><span className="fact-number">04</span><span>années d’ingénierie informatique</span></div><div><span className="fact-number">09</span><span>domaines de pratique cyber</span></div><div><span className="fact-number">∞</span><span>curiosité technique</span></div></div></div></section>

        <section id="skills" className="page-section"><SectionLabel index="02" eyebrow="Toolkit" title="Compétences & terrain de jeu" intro="Des fondamentaux réseau aux scénarios applicatifs, une boîte à outils orientée observation et exploitation contrôlée." /><div className="skills-grid">{skills.map(({ title, icon: Icon, tags, tone }) => <article className={`skill-card ${tone}`} key={title}><div className="skill-icon"><Icon size={19} /></div><h3>{title}</h3><div className="tag-list">{tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></article>)}</div><div className="cyber-strip"><div><span className="eyebrow">FOCUS CYBERSÉCURITÉ</span><h3>Reconnaissance → Validation → Remédiation</h3></div><p>TryHackMe · Hack The Box · Root-Me · CTF · Labs privés</p><ChevronDown size={20} /></div></section>

        <section id="projects" className="page-section projects-section"><SectionLabel index="03" eyebrow="Dossiers" title="Projets sélectionnés" intro="Des projets où la technique sert une intention claire : apprendre, auditer, concevoir et livrer." /><div className="projects-list">{projects.map(project => <article className="project-row" key={project.number}><span className="project-number">{project.number}</span><div className="project-main"><div className="project-heading"><h3>{project.title}</h3><span className="project-client">{project.client}</span></div><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div></div><ArrowUpRight className="project-arrow" size={21} /></article>)}</div></section>

        <section id="journey" className="page-section journey-section"><div className="journey-col"><SectionLabel index="04" eyebrow="Parcours" title="Construire les fondations." />{timeline.map(item => <div className="timeline-item" key={item.title}><span className="timeline-year">{item.year}</span><div><h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p>{item.detail}</p></div></div>)}</div><div className="journey-col experience"><p className="eyebrow">Expériences</p><h2>Sur le terrain.</h2>{experiences.map(([year, title, detail]) => <div className="experience-item" key={title}><span>{year}</span><div><h3>{title}</h3><p>{detail}</p></div></div>)}</div></section>

        <section id="contact" className="contact-section page-section"><div className="contact-inner"><div><p className="eyebrow">05 / Ouvrir un canal</p><h2>Un sujet sécurité<br /><em>à explorer ?</em></h2><p className="contact-copy">Je suis à la recherche d’un contrat d’apprentissage pour ma 5e année en 2027–2028. SOC, pentest, ingénierie sécurité ou développement backend : échangeons.</p></div><div className="contact-actions"><a className="contact-line" href="mailto:yahyaprepampsi23@gmail.com"><Mail size={18} /><span>yahyaprepampsi23@gmail.com</span><ArrowUpRight size={16} /></a><a className="contact-line" href="tel:+33684108884"><Phone size={18} /><span>06 84 10 88 84</span><ArrowUpRight size={16} /></a><div className="contact-location"><MapPin size={18} /><span>Nantes · Loire-Atlantique · Région parisienne</span></div></div></div></section>
      </main>
      <footer className="footer"><span>© 2026 W1SD3</span><span>BUILT WITH CURIOSITY <span className="footer-dot">●</span></span><a href="#top">RETOUR EN HAUT ↑</a></footer>
    </div>
  );
}
