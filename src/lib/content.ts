import { getCollection, type CollectionEntry } from "astro:content";
import { t } from "./i18n";

export async function getProjects() {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => b.data.order - a.data.order);
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  return projects.flatMap((project) =>
    project.data.spotlight ? [{ project, spotlight: project.data.spotlight }] : []
  ).sort((a, b) => a.spotlight.order - b.spotlight.order);
}

export async function getArchiveEntries() {
  const entries = await getCollection("archive");
  return entries.sort((a, b) => b.data.order - a.data.order);
}

export async function getArchiveListings() {
  const entries = await getArchiveEntries();
  const fieldwork = entries.flatMap(entry =>
    entry.data.contribution ? [{ entry, order: entry.data.contribution.order }] : []
  ).sort((a, b) => a.order - b.order).map(({ entry }) => entry);
  const events = entries.filter(entry => !entry.data.contribution)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
  return { fieldwork, events };
}

export function archiveSearchItem(entry: CollectionEntry<"archive">) {
  const { contribution, summary, title, order, tags } = entry.data;
  const type = contribution ? "contributions" : "archive";
  return {
    type: { en: t("en", type), it: t("it", type) },
    title: contribution?.title ?? title,
    summary: contribution?.description ?? summary,
    href: `/archive/${entry.slug}`,
    order,
    tags
  };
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
      order: entry.data.order
    })),
    ...archive.map(archiveSearchItem),
    ...experiences.map((entry) => ({
      type: { en: "Experience", it: "Esperienza" },
      title: entry.data.title,
      summary: entry.data.summary,
      href: `/experience/${entry.slug}`,
      order: entry.data.order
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
