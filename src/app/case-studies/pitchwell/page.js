import Link from "next/link";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Section from "@/components/Section";

export const metadata = {
  title: "PitchWell | Valyria Studios",
  description: "How Valyria contributed to PitchWell’s drafting, follow-up, and membership workflows.",
};

const contributions = [
  {
    title: "Pitch drafting and review",
    description: "Valyria updated how PitchWell structures drafts. Changes include using the sender’s saved facts, formatting podcast pitches with clear bullets, and running a second model review before a draft is returned.",
  },
  {
    title: "Persona and bio",
    description: "Members can review a proposed bio in the ideation conversation and save it to their profile. The profile and persona work gives the drafting flow a place to draw on a member’s own details.",
  },
  {
    title: "Contacts and follow-ups",
    description: "Valyria added saved contacts and contact lists, with entry points for pitching or starting a follow-up. The follow-up workflow cancels scheduled messages when a reply arrives.",
  },
  {
    title: "Membership checkout",
    description: "Valyria connected payment-link purchases with member accounts and added a check for existing subscriptions before starting another checkout.",
  },
];

export default function PitchWellCaseStudy() {
  return (
    <>
      <Section variant="hero">
        <Container size="xl">
          <Link className="text-link text-caption" href="/work">Back to Work</Link>
          <h1 className="heading-xl mt-6 mb-5">PitchWell</h1>
          <p className="text-body-lg max-w-2xl mb-7">
            Valyria helps PitchWell develop and maintain its PR platform for drafting pitches,
            organizing outreach, and managing member access.
          </p>
          <Button href="https://gopitchwell.com/">Visit PitchWell</Button>
        </Container>
      </Section>
      <Section>
        <Container size="xl">
          <h2 className="heading-md mb-6">Product walkthrough</h2>
          <p className="text-body mb-5 max-w-2xl">
            Explore PitchWell’s dashboard, pitch formats and composer tools, contact finder, nurture
            pipeline, Scheduled Sends, writing samples, and Learn. The walkthrough stops before
            generating a pitch.
          </p>
          <figure className="max-w-5xl">
            <video
              aria-label="PitchWell product walkthrough"
              className="block w-full"
              controls
              playsInline
              preload="none"
              poster="/demos/pitchwell.webp"
              src="/demos/pitchwell.mp4"
            >
              <a href="/demos/pitchwell.mp4">Download the walkthrough</a>
            </video>
            <figcaption className="text-caption mt-3">
              Music: <a className="text-link" href="https://www.scottbuckley.com.au/library/a-kind-of-hope/">A Kind of Hope</a> by Scott Buckley.{" "}
              <a className="text-link" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Excerpt with fades.
            </figcaption>
          </figure>
        </Container>
      </Section>
      <Section variant="gray">
        <Container size="xl">
          <h2 className="heading-md mb-9">What Valyria built</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {contributions.map(({ title, description }) => (
              <article key={title} className="border-t border-[var(--rule)] pt-5">
                <h3 className="heading-xs mb-3">{title}</h3>
                <p className="text-body max-w-lg">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
