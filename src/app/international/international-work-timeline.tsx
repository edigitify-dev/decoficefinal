import { WorkTimeline } from "@/components/ui/work-timeline";

const steps = [
  {
    title: "Discovery call",
    description:
      "Your location, project type, size, scope and timeline, at a time that suits your time zone.",
  },
  {
    title: "Site and brief",
    description: "We review your site, existing plans and brief with you and your local team.",
  },
  {
    title: "Proposal",
    description: "We agree on the scope, deliverables and key dates before design begins.",
  },
  {
    title: "Concept design",
    description: "We share layouts, mood boards and early 3D views for your feedback.",
  },
  {
    title: "Detailed design",
    description:
      "We develop the approved concept into coordinated working drawings and specifications.",
  },
  {
    title: "Local approvals",
    description:
      "We work with your local consultant to prepare the design information for approvals.",
  },
  {
    title: "Build support",
    description:
      "We answer design questions from your contractor online and visit the site when needed.",
  },
  {
    title: "Handover",
    description:
      "We review the finishing details with your team and hand over the project documents.",
  },
] as const;

export function InternationalWorkTimeline() {
  return (
    <WorkTimeline
      id="international-work"
      heading={
        <>
          How We Work With
          <br /> International Clients
        </>
      }
      description="Mostly online, with our team on site when it matters."
      steps={steps}
    />
  );
}
