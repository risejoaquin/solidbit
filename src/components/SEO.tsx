import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
}

export function SEO({ title, description, image }: SEOProps) {
  const defaultTitle = 'Solidbit | Soluciones de Software Empresarial';
  const defaultDesc = 'En Solidbit, desarrollamos y proveemos soluciones de software prefabricadas de grado empresarial listas para usarse en producción.';
  
  const pageTitle = title ? (title === 'Solidbit' ? defaultTitle : `${title} | Solidbit`) : defaultTitle;
  
  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description || defaultDesc} />
      {image && <meta property="og:image" content={image} />}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description || defaultDesc} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description || defaultDesc} />
    </Helmet>
  );
}
