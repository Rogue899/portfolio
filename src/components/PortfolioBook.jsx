import React, { useState, useEffect, useRef } from 'react';
import HTMLFlipBook from "react-pageflip";
import './PortfolioBook.css';

const PageCover = React.forwardRef((props, ref) => {
  return (
    <div className="page page-cover" ref={ref} data-density="soft">
      <div className="page-content">
        <h2>{props.children}</h2>
      </div>
    </div>
  );
});

const Page = React.forwardRef((props, ref) => {
  return (
    <div className="page" ref={ref} data-density="soft">
      <div className="page-content">
        {props.children}
      </div>
    </div>
  );
});

const PortfolioBook = ({ onClose }) => {
  const flipBook = useRef();
  const [page, setPage] = useState(0);
  const [totalPage, setTotalPage] = useState(11); // 2 covers + 9 content pages

  const onPage = (e) => {
    setPage(e.data);
  };

  const onChangeOrientation = (e) => {
    // Orientation change handler
  };

  const onChangeState = (e) => {
    // State change handler
  };

  const handleDownloadCV = () => {
    // Generate CV text content
    const cvContent = `TAREK ROUKOS
Senior Software Engineer, Full-Stack & AI
==========================================

CONTACT INFORMATION
-------------------
Location: Beirut, Lebanon (open to relocation anywhere, or remote)
Phone: +961 70 514 899
Email: tarek.roukos@lau.edu
LinkedIn: https://www.linkedin.com/in/tarek-roukos-60058a9b
GitHub: https://github.com/Rogue899
Portfolio: https://tarek-roukos-portfolio.vercel.app/

SUMMARY
-------
Senior software engineer with 7+ years building hospitality and commerce products: hotel operations, restaurant reservations, social shopping. Angular, React and TypeScript on the front end; C#, Python and Node on the back end. I mentor developers, work directly with clients, and use AI coding tools (Claude Code, Codex, Gemini) every day to ship faster.

EXPERIENCE
----------

Growth Technology, Beirut · Senior Software Engineer · Dec 2025 – Present
Firo: an AI hospitality platform (hotel operations dashboard + guest app) that runs a fully autonomous hotel in Las Vegas.
- Build the hotel-operations side of the product: the screens the team uses to run an autonomous hotel, from housekeeping and shift scheduling to room access, payments and guest ID checks.
- Took features from spec to production with the back-end teams, including payments with Stripe (card holds, fraud disputes) and physical access hardware (doors, NFC room keys).
- Upgraded the platform from Angular 15 to 17 to make the move to micro-frontends possible, an approach I suggested when I joined (smaller, independent parts that AI coding tools handle better than one big codebase).
- Angular, TypeScript, micro-frontends, Kubernetes, Firebase, Stripe, MQTT.

Born Interactive, Beirut · Senior Web Developer · 2025
Digital agency building websites for corporate and institutional clients.
- Built client websites on the agency's CMS for clients including SITA, the global air-transport IT company (its main website), and Notre Dame University (NDU).
- Worked directly with clients and handled their support when issues came up.
- SharePoint + Akumina, C# / MVC, React + TypeScript.

SerVme – Lebanon · Software Engineer · 2021 – 2025 · Remote
SerVme: a reservation and guest-management platform for restaurants and hotels, used by 3,000+ venues across the Middle East (Hyatt, Accor and IHG hotels among its clients).
- Floor plan: built the floor plan editor, where a venue lays out its tables and room and saves it, and the live floor plan where you tap a table to reserve it, order, and pay through the POS or by NFC.
- Worked across the move of the web app from AngularJS to React (PHP back end).
- Worked on POS integrations, guest profiles and WhatsApp booking messages.
- Mentored two junior developers in India, remotely.

Lemonade Fashion (now PIPP) · Full-Stack Developer · 2021 (7 months)
PIPP: a social shopping app: people share fashion posts and buy the items straight from them.
- Full-stack development with a Python back end, alongside React.js and Android Development.
- Worked on cross-platform solutions and mobile application development.

CME, Beirut · Junior Software Engineer · 2019 – 2020
Software services company with a startup incubator. One of three engineers on Mycelium, a developer onboarding tool: pick the packages you need and it sets up your whole development environment.
- Built the Electron desktop app and the product website; back end in C# / .NET.

PROJECTS (INDEPENDENT, BUILT SOLO)
----------------------------------
- ARC: an always-on personal AI agent: long-term memory, skills it learns, voice and messaging, scheduled work, and real actions within limits, asking a human before anything risky. Tested end to end on a Shopify store through a Shopify engine I built: the agent publishes products, manages stock and services orders.
- Agent pipeline platform: a team of AI agents (Claude Code, OpenAI Codex, Google Gemini) on my own server that I use to design and run production pipelines: video, game assets, 3D, code. Each pipeline has planned stages, quality gates and a human review before anything ships. Built the guardrails that keep the agents in line (automated checks that block an unsafe action or steer the agent back on course) and a library of reusable skills the agents follow.
- Video production pipeline: takes a client's brief to finished short ads, delivered every few days: script and shot planning, generation, editing, automated quality checks, delivery (Google Veo, Blender, ffmpeg).

SKILLS
------
- Frontend: Angular (v17), AngularJS (v1), React (Hooks, Context API, Class Components), TypeScript, JavaScript (ES6+), micro-frontends, Three.js, Tailwind CSS, Material UI, GSAP, Redux, LocalForage, IndexedDB
- Backend: C# / .NET, Python, Node.js, PHP, REST, GraphQL (Apollo Client), WebSockets (Pusher), MQTT, Elasticsearch, PostgreSQL, SQL Server, MySQL
- AI: LLM integration (Anthropic, OpenAI, Google), AI agents and multi-agent orchestration, workflow pipelines (DAG), guardrails and output validation, MCP, RAG (embeddings + vector search), AI coding tools (Claude Code, Codex, Gemini, Copilot)
- Platforms: Docker, Kubernetes, CI/CD (GitHub Actions, Jenkins), Firebase, Stripe, Electron, SharePoint, Akumina, Skwid CMS (C#, MVC, View Components, Sass), Linux, Windows
- Tools & Practices: Git, NPM, PNPM, Yarn, Axios, SCRUM, Android Development, Leadership

EDUCATION
---------
Lebanese American University, Beirut
B.S. Management Information Systems, minor in Computer Science (2013–2018)

CERTIFICATIONS
--------------
HackerRank Problem Solving Certificate
https://www.hackerrank.com/certificates/93f72b72b7e6

LANGUAGES
---------
English (fluent) · Arabic (native) · French (beginner)
`;

    // Create blob and download
    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Tarek_Roukos_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    // Try to get page count after book is initialized
    const timer = setTimeout(() => {
      try {
        if (flipBook.current && typeof flipBook.current.getPageFlip === 'function') {
          const pageFlip = flipBook.current.getPageFlip();
          if (pageFlip && typeof pageFlip.getPageCount === 'function') {
            const pageCount = pageFlip.getPageCount();
            if (pageCount > 0) {
              setTotalPage(pageCount);
            }
          }
        }
      } catch (error) {
        // Page count not available yet
      }
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="portfolio-book-fullscreen">
      <button className="book-close-button" onClick={onClose}>×</button>
      <button className="book-download-button" onClick={handleDownloadCV} title="Download CV">
        ⬇️ Download CV
      </button>
      <div className="portfolio-book-container">
        <HTMLFlipBook
          width={550}
          height={733}
          size="stretch"
          minWidth={315}
          maxWidth={1000}
          minHeight={400}
          maxHeight={1533}
          maxShadowOpacity={0.5}
          showCover={false}
          mobileScrollSupport={true}
          usePortrait={true}
          flippingTime={1000}
          onFlip={onPage}
          onChangeOrientation={onChangeOrientation}
          onChangeState={onChangeState}
          className="demo-book"
          ref={flipBook}
        >
          <PageCover>Tarek Roukos</PageCover>

          {/* Page 1: Contact & Summary */}
          <Page>
            <div className="cv-section">
              <h1 className="cv-name">Tarek Roukos</h1>
              <p className="cv-job-role">Senior Software Engineer, Full-Stack & AI</p>
              <div className="cv-contact">
                <p><strong>Location:</strong> Beirut, Lebanon (open to relocation anywhere, or remote)</p>
                <p><strong>Phone:</strong> +961 70 514 899</p>
                <p><strong>Email:</strong> tarek.roukos@lau.edu</p>
                <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/tarek-roukos-60058a9b" target="_blank" rel="noopener noreferrer">linkedin.com/in/tarek-roukos-60058a9b</a></p>
                <p><strong>GitHub:</strong> <a href="https://github.com/Rogue899" target="_blank" rel="noopener noreferrer">github.com/Rogue899</a></p>
              </div>

              <h2 className="cv-section-title">SUMMARY</h2>
              <p>
                Senior software engineer with 7+ years building hospitality and commerce products: hotel operations, restaurant reservations, social shopping. Angular, React and TypeScript on the front end; C#, Python and Node on the back end. I mentor developers, work directly with clients, and use AI coding tools (Claude Code, Codex, Gemini) every day to ship faster.
              </p>
            </div>
          </Page>

          {/* Page 2: Skills Part 1 */}
          <Page>
            <div className="cv-section">
              <h2 className="cv-section-title">SKILLS</h2>
              <ul className="cv-list">
                <li><strong>Frontend:</strong> Angular (v17), AngularJS (v1), React (Hooks, Context API, Class Components), TypeScript, JavaScript (ES6+), micro-frontends, Three.js, Tailwind CSS, Material UI, GSAP, Redux, LocalForage, IndexedDB</li>
                <li><strong>Backend:</strong> C# / .NET, Python, Node.js, PHP, REST, GraphQL (Apollo Client), WebSockets (Pusher), MQTT, Elasticsearch, PostgreSQL, SQL Server, MySQL</li>
                <li><strong>AI:</strong> LLM integration (Anthropic, OpenAI, Google), AI agents and multi-agent orchestration, workflow pipelines (DAG), guardrails and output validation, MCP, RAG (embeddings + vector search), AI coding tools (Claude Code, Codex, Gemini, Copilot)</li>
              </ul>
            </div>
          </Page>

          {/* Page 3: Skills Part 2 */}
          <Page>
            <div className="cv-section">
              <h3 className="cv-subsection-title">Platforms & Engineering</h3>
              <ul className="cv-list">
                <li><strong>Platforms:</strong> Docker, Kubernetes, CI/CD (GitHub Actions, Jenkins), Firebase, Stripe, Electron, Linux, Windows</li>
                <li><strong>CMS:</strong> SharePoint, Akumina, Skwid CMS (C#, MVC, View Components, Sass)</li>
                <li><strong>Architecture & Patterns:</strong> Component-based architecture, Reusable component development, Service Layer, Singleton, Mediator</li>
                <li><strong>Tools & Practices:</strong> Git (branching, merging, rebasing), NPM, PNPM, Yarn, Axios, SCRUM, Android Development, Leadership</li>
              </ul>

              <h3 className="cv-subsection-title">Languages</h3>
              <ul className="cv-list">
                <li>English (fluent) · Arabic (native) · French (beginner)</li>
              </ul>
            </div>
          </Page>

          {/* Page 4: Experience - Growth Technology */}
          <Page>
            <div className="cv-section">
              <h2 className="cv-section-title">EXPERIENCE</h2>

              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">Growth Technology – Beirut, Lebanon</h3>
                  <p className="cv-job-role">Senior Software Engineer (Dec 2025 – Present)</p>
                </div>
                <ul className="cv-job-duties">
                  <li><strong>Firo:</strong> an AI hospitality platform (hotel operations dashboard + guest app) that runs a fully autonomous hotel in Las Vegas.</li>
                  <li>Build the hotel-operations side of the product: the screens the team uses to run an autonomous hotel, from housekeeping and shift scheduling to room access, payments and guest ID checks.</li>
                  <li>Took features from spec to production with the back-end teams, including payments with Stripe (card holds, fraud disputes) and physical access hardware (doors, NFC room keys).</li>
                  <li>Upgraded the platform from Angular 15 to 17 to make the move to micro-frontends possible, an approach I suggested when I joined (smaller, independent parts that AI coding tools handle better than one big codebase).</li>
                  <li>Angular, TypeScript, micro-frontends, Kubernetes, Firebase, Stripe, MQTT.</li>
                </ul>
              </div>
            </div>
          </Page>

          {/* Page 5: Experience - Born Interactive */}
          <Page>
            <div className="cv-section">
              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">Born Interactive – Beirut, Lebanon</h3>
                  <p className="cv-job-role">Senior Web Developer (2025)</p>
                </div>
                <ul className="cv-job-duties">
                  <li>Digital agency building websites for corporate and institutional clients.</li>
                  <li>Built client websites on the agency's CMS for clients including SITA, the global air-transport IT company (its main website), and Notre Dame University (NDU).</li>
                  <li>Worked directly with clients and handled their support when issues came up.</li>
                  <li>SharePoint + Akumina, Skwid CMS (C# / MVC, View Components, Sass), React + TypeScript.</li>
                </ul>
              </div>
            </div>
          </Page>

          {/* Page 6: Experience - SerVme */}
          <Page>
            <div className="cv-section">
              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">SerVme – Lebanon</h3>
                  <p className="cv-job-role">Software Engineer (2021 – 2025) · Remote</p>
                </div>
                <ul className="cv-job-duties">
                  <li><strong>SerVme:</strong> a reservation and guest-management platform for restaurants and hotels, used by 3,000+ venues across the Middle East (Hyatt, Accor and IHG hotels among its clients).</li>
                  <li><strong>Floor plan:</strong> built the floor plan editor, where a venue lays out its tables and room and saves it, and the live floor plan where you tap a table to reserve it, order, and pay through the POS or by NFC.</li>
                  <li>Worked across the move of the web app from AngularJS to React (PHP back end).</li>
                  <li>Worked on POS integrations, guest profiles and WhatsApp booking messages.</li>
                  <li>Mentored two junior developers in India, remotely.</li>
                </ul>
              </div>
            </div>
          </Page>

          {/* Page 7: Experience - Lemonade Fashion (now PIPP) & CME */}
          <Page>
            <div className="cv-section">
              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">Lemonade Fashion (now PIPP)</h3>
                  <p className="cv-job-role">Full-Stack Developer (2021 · 7 months)</p>
                </div>
                <ul className="cv-job-duties">
                  <li><strong>PIPP:</strong> a social shopping app where people share fashion posts and buy the items straight from them.</li>
                  <li>Full-stack development with a Python back end, alongside React.js and Android Development.</li>
                  <li>Worked on cross-platform solutions and mobile application development.</li>
                </ul>
              </div>

              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">CME – Beirut, Lebanon</h3>
                  <p className="cv-job-role">Junior Software Engineer (2019 – 2020)</p>
                </div>
                <ul className="cv-job-duties">
                  <li>Software services company with a startup incubator. One of three engineers on <strong>Mycelium</strong>, a developer onboarding tool: pick the packages you need and it sets up your whole development environment.</li>
                  <li>Built the Electron desktop app and the product website; back end in C# / .NET.</li>
                </ul>
              </div>
            </div>
          </Page>

          {/* Page 8: Projects Part 1 */}
          <Page>
            <div className="cv-section">
              <h2 className="cv-section-title">PROJECTS</h2>

              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">ARC</h3>
                  <p className="cv-job-role">Independent, built solo</p>
                </div>
                <ul className="cv-job-duties">
                  <li>An always-on personal AI agent: long-term memory, skills it learns, voice and messaging, scheduled work, and real actions within limits, asking a human before anything risky. Tested end to end on a Shopify store through a Shopify engine I built: the agent publishes products, manages stock and services orders.</li>
                </ul>
              </div>

              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">Agent Pipeline Platform</h3>
                  <p className="cv-job-role">Independent, built solo</p>
                </div>
                <ul className="cv-job-duties">
                  <li>A team of AI agents (Claude Code, OpenAI Codex, Google Gemini) on my own server that I use to design and run production pipelines: video, game assets, 3D, code. Each pipeline has planned stages, quality gates and a human review before anything ships. Built the guardrails that keep the agents in line (automated checks that block an unsafe action or steer the agent back on course) and a library of reusable skills the agents follow.</li>
                </ul>
              </div>
            </div>
          </Page>

          {/* Page 9: Projects Part 2, Education & Certifications */}
          <Page>
            <div className="cv-section">
              <div className="cv-job">
                <div className="cv-job-header">
                  <h3 className="cv-job-title">Video Production Pipeline</h3>
                  <p className="cv-job-role">Independent, built solo</p>
                </div>
                <ul className="cv-job-duties">
                  <li>Takes a client's brief to finished short ads, delivered every few days: script and shot planning, generation, editing, automated quality checks, delivery (Google Veo, Blender, ffmpeg).</li>
                </ul>
              </div>

              <h2 className="cv-section-title">EDUCATION</h2>
              <div className="cv-education">
                <h3 className="cv-education-institution">Lebanese American University, Beirut</h3>
                <p className="cv-education-degree">B.S. Management Information Systems (2013–2018)</p>
                <p className="cv-education-minor">Minor in Computer Science</p>
              </div>

              <h2 className="cv-section-title">CERTIFICATIONS</h2>
              <div className="cv-certification">
                <p><strong>HackerRank Problem Solving Certificate:</strong> <a href="https://www.hackerrank.com/certificates/93f72b72b7e6" target="_blank" rel="noopener noreferrer">View Certificate</a></p>
              </div>
            </div>
          </Page>

          <PageCover>Thank You</PageCover>
        </HTMLFlipBook>
      </div>
    </div>
  );
};

export default PortfolioBook;

