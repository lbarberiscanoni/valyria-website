import Walkthrough from "./Walkthrough";
import Image from "next/image";
import Link from "next/link";
import Button from "./Button";
import { formatProjectDateRange, getDaysToCompletion, projectId } from "@/lib/projects";

export default function ProjectCard({ project, role }) {
  const { name, client, developer, designer, description, thumbnail } = project;
  const date = formatProjectDateRange(project);
  const days = getDaysToCompletion(project);
  const demo = project["video-url"];
  const videoFile = project["video-file"];
  const music = project["video-music"];
  const caseStudy = project["case-study-url"];
  const site = project["project-url"];
  const repo = project["repo-link"];
  const preview = thumbnail && (
    <Image src={thumbnail} alt={name} width={960} height={600}
      className="w-full h-auto" sizes="(max-width: 767px) 95vw, 560px" />
  );

  return (
    <article id={projectId(project)} className="project">
      <header className="project-heading">
        <h2 className="heading-md">{name}</h2>
        {date && <p className="text-caption mt-3">{date}</p>}
      </header>
      {(videoFile || preview) && <div>
        {videoFile ? (
          <figure>
            <Walkthrough name={name} src={videoFile} poster={thumbnail} />
            {music && (
              <figcaption className="text-caption mt-2">
                Music: <a className="text-link" href={music.source}>{music.title}</a> by {music.artist}.{" "}
                <a className="text-link" href={music.license}>CC BY 4.0</a>. Excerpt with fades.
              </figcaption>
            )}
          </figure>
        ) : preview && (demo ? (
          <a href={demo} aria-label={'Watch ' + name + ' demo'} className="walkthrough block">{preview}<span className="media-play" aria-hidden="true">▶</span></a>
        ) : caseStudy ? (
            <Link href={caseStudy} aria-label={'Read the ' + name + ' case study'}>{preview}</Link>
          ) : <div>{preview}</div>)}
      </div>}
      <div>
        {description && <p className="text-body mb-6">{description}</p>}
        <dl>
          {client && <div><dt>Client</dt><dd>{client}</dd></div>}
          {role && <div><dt>Role</dt><dd>{role}</dd></div>}
          {!role && developer && <div><dt>Developer</dt><dd>
            <Link className="text-link" href={'/' + developer.toLowerCase().replace(/\s+/g, "-")}>{developer}</Link>
          </dd></div>}
          {designer && <div><dt>Designer</dt><dd>{designer}</dd></div>}
          {days !== null && <div><dt>Duration</dt><dd>{days} days</dd></div>}
        </dl>
        <div className="flex flex-wrap gap-3 mt-6">
          {caseStudy && <Button href={caseStudy}>Read case study</Button>}
          {site && <Button href={site} variant={caseStudy ? "secondary" : "primary"}>{site.includes("figma.com/") ? "View design" : "View live project"}</Button>}
          {demo && !videoFile && <Button href={demo} variant="secondary">Watch demo</Button>}
          {repo && repo !== site && <Button href={repo} variant="secondary">Repository</Button>}
        </div>
      </div>
    </article>
  );
}
