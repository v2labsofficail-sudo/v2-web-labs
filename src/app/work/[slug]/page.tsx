import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/project-data";
import CaseStudyView from "@/components/CaseStudyView";

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return caseStudies.map((project) => ({
    slug: project.slug,
  }));
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyView project={project} />;
}
