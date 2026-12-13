import Link from "next/link";
import Button from "@/components/Button";
import Container from "@/components/Container";
import { Grid3Cols } from "@/components/Grid";
import Section from "@/components/Section";

const plans = [
  {
    name: "Core",
    price: "$3,000",
    description: "Our standard engagement for building or improving a product.",
    includes: [
      "Product design and software development",
      "New features and improvements to existing software",
      "Regular reviews so we can adjust priorities together",
    ],
    example: { label: "See the planning workflows in PlanterPlan", href: "/work#planterplan" },
  },
  {
    name: "Embedded engineering",
    price: "$6,000",
    description: "For teams that need an engineer working alongside them day to day.",
    includes: [
      "Work in your codebase, tools, and team routines",
      "Plan and prioritize alongside the people who use or run the software",
      "Build, deploy, and iterate within your existing systems",
    ],
    example: { label: "See the work we shipped inside PitchWell", href: "/case-studies/pitchwell" },
  },
  {
    name: "Engineering team",
    price: "$9,000",
    description: "For complex projects that require more than one developer.",
    includes: [
      "Multiple developers working on your project",
      "Capacity to tackle connected features or systems in parallel",
      "A shared plan for priorities, dependencies, and releases",
    ],
    example: { label: "Explore the CAFO Foster Care Dashboard", href: "/work#cafo-foster-care-dashboard" },
  },
];

export default function Services() {
  return (
    <>
      <Section variant="hero">
        <Container>
          <div className="text-center">
            <h1 className="heading-xl mb-6">A software team for the long run</h1>
            <p className="text-body-lg max-w-3xl mx-auto mb-7">
              Valyria pairs student developers with experienced engineers to build and improve software
              for your organization. We work with you month to month, so the team can learn how you
              operate and keep improving the product as your needs change.
            </p>
            <Button href="#contact">Talk about your project</Button>
          </div>
        </Container>
      </Section>

      <Section variant="gray">
        <Container>
          <div className="max-w-3xl mb-9">
            <h2 className="heading-md mb-4">Monthly plans</h2>
            <p className="text-body-lg">
              Choose the level of involvement your project needs. We agree on what to tackle first
              and revisit the scope as the work evolves.
            </p>
          </div>
          <Grid3Cols>
            {plans.map(({ name, price, description, includes, example }) => (
              <article key={name} className="flex flex-col border border-[var(--rule)] bg-white rounded-lg p-8">
                <h3 className="heading-xs mb-3">{name}</h3>
                <p className="text-4xl font-bold mb-5">
                  {price}<span className="text-lg font-normal text-gray-600">/month</span>
                </p>
                <p className="text-body mb-4">{description}</p>
                <ul className="text-body list-disc pl-5 space-y-2 mb-7">
                  {includes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="mt-auto border-t border-[var(--rule)] pt-4">
                  <Link className="text-link text-body-sm" href={example.href}>{example.label}</Link>
                  <Button
                    href="mailto:contact@valyriastudios.com"
                    variant="secondary"
                    fullWidth
                    className="mt-5"
                    aria-label={`Discuss ${name}`}
                  >
                    Discuss this plan
                  </Button>
                </div>
              </article>
            ))}
          </Grid3Cols>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="heading-md mb-5">How we work each week</h2>
          <p className="text-body-lg max-w-3xl mb-8">
            In a weekly working session, we try ideas, review what shipped, and decide what to improve next.
          </p>
          <Grid3Cols>
            <div>
              <h3 className="heading-xs mb-3">Start with a prototype</h3>
              <p className="text-body">
                Use AI coding tools to prototype an idea yourself, or make one with us. Either way,
                we can try a real workflow together and see what’s worth building.
              </p>
            </div>
            <div>
              <h3 className="heading-xs mb-3">Design around the work</h3>
              <p className="text-body">
                We talk to the people who will use the software and design around the job they need
                to do. That helps us decide which parts of the prototype belong in the product.
              </p>
            </div>
            <div>
              <h3 className="heading-xs mb-3">Build in small releases</h3>
              <p className="text-body">
                We ship a useful piece at a time. At the next session we look at how people use it
                and decide what to refine or build next.
              </p>
            </div>
          </Grid3Cols>
          <p className="text-body-lg max-w-3xl mt-9">
            Over time, those releases add up to a bespoke operating system for your business. The
            goal is for the software to pay for itself by helping your team follow up faster, serve
            more customers, and grow revenue.
          </p>
        </Container>
      </Section>

      <Section variant="gray">
        <Container size="md">
          <h2 className="heading-md mb-8">Frequently asked questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="heading-xs mb-3">Can you work on software we already have?</h3>
              <p className="text-body">Yes. We can work with your existing product, as we did with PlanterPlan and PitchWell.</p>
            </div>
            <div>
              <h3 className="heading-xs mb-3">Who will work on my project?</h3>
              <p className="text-body">Student developers work under the guidance of experienced engineers, with design support as part of the engagement.</p>
            </div>
            <div>
              <h3 className="heading-xs mb-3">What if I need to cancel?</h3>
              <p className="text-body">You can cancel with 30 days’ notice. We’ll help with the handoff and provide your project assets and documentation.</p>
            </div>
            <div>
              <h3 className="heading-xs mb-3">Can we agree on a different scope?</h3>
              <p className="text-body">Yes. Tell us what you need and we can discuss a scope that fits your project.</p>
            </div>
          </div>
        </Container>
      </Section>

      <Section variant="cta" id="contact">
        <Container size="md">
          <h2 className="heading-md mb-5">Discuss your project</h2>
          <p className="text-body-lg max-w-2xl mx-auto mb-7">
            Tell us what you want to build or improve and who it’s for. We can talk through what a first month together could look like.
          </p>
          <Button href="mailto:contact@valyriastudios.com" variant="white">Contact us</Button>
        </Container>
      </Section>
    </>
  );
}
