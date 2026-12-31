import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { primaryServicesData } from "@/config/services";
import { portfolioProjects } from "@/config/projects";
import { propertyListings } from "@/config/properties";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/properties",
    "/contact",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = primaryServicesData.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectRoutes = portfolioProjects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const propertyRoutes = propertyListings.map((property) => ({
    url: `${SITE_URL}/properties/${property.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes, ...propertyRoutes];
}
