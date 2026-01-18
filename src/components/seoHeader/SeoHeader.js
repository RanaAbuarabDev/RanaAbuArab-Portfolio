import React from "react";
import { Helmet } from "react-helmet";
import {
  greeting,
  seo,
  socialMediaLinks,
  experience,
  contactPageData,
  certifications,
} from "../../config/index.js";

function SeoHeader() {
  // ===== Social links =====
  const sameAs = socialMediaLinks
    .filter(
      (media) =>
        !(media.link.startsWith("tel") || media.link.startsWith("mailto"))
    )
    .map((media) => media.link);

  const mail = socialMediaLinks
    .find((media) => media.link.startsWith("mailto"))
    ?.link.substring("mailto:".length);

  // ===== Job info (SAFE) =====
  const job = experience.sections
    ?.find((section) => section.work)
    ?.experiences?.[0];

  const jobTitle = job?.title || "";
  const company = job?.company || "";

  // ===== Certifications =====
  const credentials = certifications.certifications.map((certification) => ({
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalCredential",
    url: certification.certificate_link,
    name: certification.title,
    description: certification.subtitle,
  }));

  // ===== Schema.org data =====
  const data = {
    "@context": "https://schema.org/",
    "@type": "Person",
    name: greeting.title,
    url: seo?.og?.url,
    email: mail,
    telephone: contactPageData.phoneSection?.subtitle,
    sameAs: sameAs,
    ...(jobTitle && { jobTitle }),
    ...(company && {
      worksFor: {
        "@type": "Organization",
        name: company,
      },
    }),
    address: {
      "@type": "PostalAddress",
      addressLocality: contactPageData.addressSection?.locality,
      addressRegion: contactPageData.addressSection?.region,
      addressCountry: contactPageData.addressSection?.country,
      postalCode: contactPageData.addressSection?.postalCode,
      streetAddress: contactPageData.addressSection?.streetAddress,
    },
    hasCredential: credentials,
  };

  return (
    <Helmet>
      <title>{seo?.title}</title>
      <meta name="description" content={seo?.description} />
      <meta property="og:title" content={seo?.og?.title} />
      <meta property="og:type" content={seo?.og?.type} />
      <script type="application/ld+json">
        {JSON.stringify(data)}
      </script>
    </Helmet>
  );
}

export default SeoHeader;
