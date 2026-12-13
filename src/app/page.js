import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import projectsData from "./data/projects.json";
import { projectId } from "@/lib/projects";

const featured = [
  ["PlanterPlan", "Project planning for church teams"],
  ["AI Advocate", "A bilingual guide to California legislation"],
  ["Help One Child Survey", "Tablet voting for fundraising events"],
].map(([name, caption]) => ({
  project: projectsData.projects.find(project => project.name === name),
  caption,
}));

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Container className="intro">
        <div>
          <h1>We build software.<br />We build <em>careers.</em></h1>
          <p>Valyria Studios pairs student developers with experienced engineers to build software for clients.</p>
          <div className="intro-actions">
            <Button href="/work">View our work <Arrow /></Button>
            <Link className="text-link" href="/services">Our services</Link>
          </div>
        </div>
        <Image className="crossing" src="/crossing.webp" alt="" width={1536} height={1024}
          sizes="(max-width: 800px) 100vw, (max-width: 1280px) 54vw, 680px" preload />
      </Container>
      <Container>
        <section className="selection">
          <div className="section-title">
            <h2 className="heading-md">Selected work</h2>
            <Link href="/work">All projects <Arrow /></Link>
          </div>
          <div className="showcase">
            {featured.map(({project, caption}) => (
              <Link key={project.name} href={'/work#' + projectId(project)}>
                <div className="print">
                  <Image src={project.thumbnail} width={800} height={500} alt=""
                    sizes="(max-width: 800px) 85vw, 330px" />
                </div>
                <h3>{project.name} <Arrow /></h3>
                <p>{caption}</p>
              </Link>
            ))}
          </div>
        </section>
        <section className="story">
          <h2 className="heading-md">How we started</h2>
          <div>
            <p><a href="https://www.linkedin.com/in/lorenzo-barberis-canonico-612734aa/">Lorenzo Barberis Canonico</a> and <a href="https://www.linkedin.com/in/ychen/">Yan Chen</a> started Valyria to turn client projects into paid, part-time work for computer science students.</p>
            <p>Many of our developers first worked with Lorenzo when he <a href="https://www.loom.com/share/d17221546a8d417b96f3192bc606d8da">coached them in speech and debate</a>.</p>
            <Link href="/team">Meet the team <Arrow /></Link>
          </div>
        </section>
      </Container>
    </>
  );
}
