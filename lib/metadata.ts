import type { Metadata } from "next";
import { profile } from "@/data/profile";
import type { Project } from "@/data/projects";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || profile.websiteUrl;

export function buildBaseMetadata(): Metadata {
  const title = `${profile.name} — ${profile.role}`;
  const description = profile.brandStatement + " " + profile.introduction[0];

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: `%s · ${profile.name}`,
    },
    description,
    keywords: [
      "Ajex Joshy",
      "AI Full-Stack Engineer",
      "Software Engineer",
      "Distributed Systems",
      "Product Builder",
      "STAB",
      "spotQ",
      "11Jersey",
      "Kerala",
    ],
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: SITE_URL,
      siteName: profile.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: SITE_URL,
    image: `${SITE_URL}${profile.avatarUrl}`,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Kerala",
      addressCountry: "IN",
    },
    sameAs: [profile.socials.github.href, profile.socials.linkedin.href],
    description: profile.brandStatement,
  };
}

export function buildProjectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.name} — ${project.subtitle}`,
    description: project.shortDescription,
    url: `${SITE_URL}/work/${project.slug}`,
    author: {
      "@type": "Person",
      name: profile.name,
    },
    keywords: project.techStack.join(", "),
  };
}
