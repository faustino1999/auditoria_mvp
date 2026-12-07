import { useEffect } from "react";
import { site } from "../lib/site";

interface MetaProps {
  title: string;
  description: string;
  path?: string;
}

export function Meta({ title, description, path = "/" }: MetaProps) {
  useEffect(() => {
    document.title = `${title} | ${site.company}`;
    setMeta("description", description);
    setMeta("og:title", `${title} | ${site.company}`, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", `${site.siteUrl}${path}`, "property");
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${site.siteUrl}${path}`;
  }, [description, path, title]);

  return null;
}

function setMeta(
  name: string,
  content: string,
  attribute: "name" | "property" = "name"
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${name}"]`
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.content = content;
}
