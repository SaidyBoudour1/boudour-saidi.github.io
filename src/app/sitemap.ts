import type { MetadataRoute } from "next";
import { PROJECTS } from "@/data/projects";

export const dynamic = "force-static";

const BASE_URL = "https://saidyboudour1.github.io/boudour-saidi.github.io";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/web-development",
    "/digital-marketing",
    "/projects",
    "/contact",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const projectRoutes = PROJECTS.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
