import { getCollection } from "astro:content";

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => b.data.order - a.data.order);
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  const featured = projects.filter((project) => project.data.featured);
  const remaining = projects.filter((project) => !project.data.featured);
  return [...featured, ...remaining].slice(0, 3);
}

export async function getArchiveEntries() {
  const entries = await getCollection("archive");
  return entries.sort((a, b) => b.data.order - a.data.order);
}

export async function getExperienceEntries() {
  return (await getCollection("experiences")).sort((a, b) => b.data.order - a.data.order);
}

export async function getCertifications() {
  return (await getCollection("certifications")).sort((a, b) => b.data.order - a.data.order);
}

export async function getSearchItems() {
  const [projects, archive, experiences, certifications] = await Promise.all([
    getProjects(), getArchiveEntries(), getExperienceEntries(), getCertifications()
  ]);
  return [
    ...projects.map((entry) => ({
      type: { en: "Project", it: "Progetto" },
      title: entry.data.title,
      summary: entry.data.summary,
      href: `/projects/${entry.slug}`,
      order: entry.data.order,
      tags: entry.data.technologies
    })),
    ...archive.map((entry) => ({
      type: { en: "Archive", it: "Archivio" },
      title: entry.data.title,
      summary: entry.data.summary,
      href: `/archive/${entry.slug}`,
      order: entry.data.order,
      tags: entry.data.tags
    })),
    ...experiences.map((entry) => ({
      type: { en: "Experience", it: "Esperienza" },
      title: entry.data.title,
      summary: entry.data.summary,
      href: `/experience/${entry.slug}`,
      order: entry.data.order,
      tags: entry.data.technologies
    })),
    ...certifications.map((entry) => ({
      type: { en: "Certification", it: "Certificazione" },
      title: entry.data.title,
      summary: entry.data.summary,
      href: `/experience/certifications/${entry.slug}`,
      order: entry.data.order,
      tags: [entry.data.issuer]
    }))
  ].sort((a, b) => b.order - a.order);
}
