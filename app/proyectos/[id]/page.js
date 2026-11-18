import { notFound } from 'next/navigation'
import { PROJECTS } from '@/lib/projects'
import ProjectDetailClient from '@/components/portfolio/project-detail-client'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }) {
  const { id } = await params
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) return {}

  return {
    title: `${project.title} — ${project.subtitle || project.category?.es || 'Proyecto'}`,
    description: project.description?.es || `${project.title} por Jared Durón, filmmaker en Barcelona.`,
    openGraph: {
      title: `${project.title} | Jared Durón`,
      description: project.description?.es,
      images: project.cover ? [{ url: project.cover }] : undefined,
    },
  }
}

export default async function ProjectPage({ params }) {
  const { id } = await params
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) notFound()

  const relatedProjects = PROJECTS.filter((p) => p.id !== project.id).slice(0, 6)

  return <ProjectDetailClient project={project} relatedProjects={relatedProjects} />
}
