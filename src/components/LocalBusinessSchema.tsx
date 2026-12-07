import { useEffect } from "react";
import { site } from "../lib/site";

export function LocalBusinessSchema() {
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "AccountingService",
      name: site.company,
      url: site.siteUrl,
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address,
        addressLocality: site.city,
        addressCountry: "AO"
      },
      areaServed: {
        "@type": "Country",
        name: "Angola"
      }
    };
    let script = document.head.querySelector<HTMLScriptElement>(
      'script[data-business-schema="true"]'
    );
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.businessSchema = "true";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
    return () => script?.remove();
  }, []);

  return null;
}
