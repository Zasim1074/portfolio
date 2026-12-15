import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";

export function ProjectTile({ title, category, image, description, repo, live }: { title: string; category: string; image: string; description: string; repo: string; live?: string }) {
  const illustrated = image.includes("-art.png");
  return <article className="project-tile" data-project={title}>
    <div className="project-tile-image">
      <Image src={image} alt={`${title} ${illustrated ? "illustrated project concept" : "project preview"}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
      {illustrated && <span className="work-image-label">AI-GENERATED VISUAL</span>}
    </div>
    <div className="project-tile-body">
      <p className="project-tile-category">{category}</p>
      <h3>{title}</h3>
      <p className="project-tile-description">{description}</p>
      <div className="project-tile-links"><a href={repo} target="_blank" rel="noopener noreferrer"><Github size={15} aria-hidden="true" /> Source <span className="sr-only">for {title}</span></a>{live && <a href={live} target="_blank" rel="noopener noreferrer">Live <span className="sr-only">{title}</span><ArrowUpRight size={15} aria-hidden="true" /></a>}</div>
    </div>
  </article>;
}
