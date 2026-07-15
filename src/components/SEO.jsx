import { Helmet } from "react-helmet-async";
import { SITE_CONFIG } from "../config/site";

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = "website"
}) {
  const siteUrl = SITE_CONFIG.seo.url;
  const defaultImage = `${siteUrl}${SITE_CONFIG.seo.ogImage}`;
  
  const seoData = {
    title: title ? `${title} | Om EV Motors` : "Om EV Motors - Trusted EV Parts Distribution Partner | Dealer Pricing | Chennai",
    description: description || SITE_CONFIG.description,
    keywords: keywords || "EV parts Chennai, electric vehicle spares, EV batteries, EV chargers, EV conversion kits, e-rickshaw parts, EV bike parts, lithium batteries, BLDC motors, Om EV Motors",
    image: image || defaultImage,
    url: url ? `${siteUrl}${url}` : siteUrl,
    type
  };

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{seoData.title}</title>
      <meta name="title" content={seoData.title} />
      <meta name="description" content={seoData.description} />
      <meta name="keywords" content={seoData.keywords} />
      <meta name="author" content={SITE_CONFIG.name} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={seoData.url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={seoData.type} />
      <meta property="og:url" content={seoData.url} />
      <meta property="og:title" content={seoData.title} />
      <meta property="og:description" content={seoData.description} />
      <meta property="og:image" content={seoData.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:site_name" content={SITE_CONFIG.name} />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoData.url} />
      <meta name="twitter:title" content={seoData.title} />
      <meta name="twitter:description" content={seoData.description} />
      <meta name="twitter:image" content={seoData.image} />
    </Helmet>
  );
}