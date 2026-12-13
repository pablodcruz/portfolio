import { projects, type Project } from "./content/projects";
import { ArtPlate } from "./components/ArtPlate";
import { Header, Footer } from "./components/SiteFurniture";
import { ActivationLesson } from "./components/ActivationLesson";
import { Study } from "./components/Study";

function ProjectEntry({ project, number }: { project: Project; number: number }) {
  const { id, name, medium, status, demo, source, summary, question, walkthrough, evidence } = project;
  return (
    <article id={id} className="entry">
      <div className="cover">
        <span className="micro">{String(number).padStart(2, "0")}</span>
        <Study id={id}/>
      </div>
      <div className="description">
        <span className="micro">{medium}</span>
        <h3>{name}</h3>
        <p>{summary}</p>
      </div>
      <div className="entrylinks">
        <span className="status">{status}</span>
        {demo && <a href={demo.url}>{demo.label}</a>}
        {source && <a href={source} aria-label={name + " repository"}>Repository</a>}
      </div>
      {id === "analytics" && <ActivationLesson/>}
      <details>
        <summary>{question}</summary>
        <div className="answer">
          <p>{walkthrough}</p>
          {evidence && <a href={evidence}>Inspect the source at this revision</a>}
        </div>
      </details>
    </article>
  );
}

export default function Home() {
  return (
    <div id="top">
      <Header/>
      <main id="content" tabIndex={-1}>
        <section className="atelier" aria-labelledby="title">
          <div className="wrap spread">
            <div className="intro">
              <span className="micro">Independent project index</span>
              <h1 id="title">I build software.<br/><em>I teach it, too.</em></h1>
              <p>Try a tool, read the code, or follow the question that shaped it. These are my experiments in AI, data and the web.</p>
              <a className="button" href="#work">Explore the projects <span aria-hidden="true">↓</span></a>
            </div>
            <div className="plate">
              <ArtPlate/>
              <nav aria-label="Jump to a study">
                <a href="#analytics">Try data lab</a>
                <a href="#canvas">Canvas</a>
                <a href="#reader">Reader</a>
              </nav>
            </div>
          </div>
        </section>
        <section id="work" className="wrap section">
          <div className="sectionhead">
            <h2>Selected work</h2>
            <span className="micro">{projects.length} independent projects</span>
          </div>
          {projects.map((project, i) => <ProjectEntry key={project.id} project={project} number={i + 1}/>)}
        </section>
        <section className="practice" id="practice">
          <div className="wrap section">
            <h2>How I teach</h2>
            <div className="steps">
              <article>
                <span className="micro">01 / Isolate</span>
                <h3>Start with one question.</h3>
                <p>The Canvas lab keeps the controls in HTML. You can change the renderer without rebuilding the interface.</p>
                <a href="#canvas">Canvas Native Lab ↑</a>
              </article>
              <article>
                <span className="micro">02 / Trace</span>
                <h3>Keep the input in reach.</h3>
                <p>In the analytics lab, you can inspect the sample data and SQL instead of taking a chart on trust.</p>
                <a href="#analytics">Analytics Learning Lab ↑</a>
              </article>
              <article>
                <span className="micro">03 / Check</span>
                <h3>Name the passing result.</h3>
                <p>The pabStack work log separates what was tested from what actually shipped. A review branch shows progress, not a release.</p>
                <a href="#work-log">pabStack Work Log ↑</a>
              </article>
            </div>
          </div>
        </section>
        <div id="about" className="about wrap section">
          <span className="micro">About</span>
          <p>My independent work sits between software engineering and developer education. I’m interested in what makes a tool understandable: a useful fallback, a reproducible example, or a failure that tells you what to do next.</p>
        </div>
      </main>
      <Footer/>
    </div>
  );
}
