// src/app/work/page.js

import projectsData from "@/app/data/projects.json";
import Section from "@/components/Section";
import Container from "@/components/Container";
import Button from "@/components/Button";

import ProjectCard from "@/components/ProjectCard";
import { sortProjectsByDate } from "@/lib/projects";


export default function Work() {
  const projects = sortProjectsByDate(projectsData.projects);

  return (
    <>
      {/* Hero Section */}
      <Section variant="hero">
        <Container>
          <h1 className="heading-xl mb-6">Our Work</h1>
          <p className="text-body-lg max-w-2xl">
            Watch walkthroughs and explore the software and prototypes our teams have built for clients.
          </p>
        </Container>
      </Section>
      
      {/* Projects Section */}
      <Section>
        <Container>
          {projects.map(project => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </Container>
      </Section>
      
      {/* Call to Action */}
      <Section variant="cta">
        <Container size="md">
          <h2 className="heading-md mb-6">Have a project in mind?</h2>
          <p className="text-body-lg max-w-2xl mx-auto mb-8">
            See how we design, build, and improve software with your team.
          </p>
          <Button 
            href="/services" 
            variant="white"
          >
            Explore Our Services
          </Button>
        </Container>
      </Section>
    </>
  );
}