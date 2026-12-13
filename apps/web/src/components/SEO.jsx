import React from 'react';
import { Helmet } from 'react-helmet';

const SITE_URL = 'https://cartiq.tech';
const SHARE_IMAGE = 'https://horizons-cdn.hostinger.com/25683a28-809d-431b-944c-a6ef2c194b5c/34c4554fe6b1a8a9d38eb271d817491b.png';

const SEO = ({ title, description, path = '/', jsonLd, noIndex = false }) => {
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noIndex && <meta name="robots" content="noindex,follow" />}
      <link rel="canonical" href={canonical} />
      <meta property="og:site_name" content="CartIQ" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={SHARE_IMAGE} />
      <meta property="og:image:alt" content="CartIQ product preview showing grocery spending insights" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={SHARE_IMAGE} />
      {schemas.map((schema, index) => (
        <script type="application/ld+json" key={`${path}-schema-${index}`}>
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
