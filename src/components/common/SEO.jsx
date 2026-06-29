import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "Ram kumar | Junior Frontend Architect & UI/UX Engineer", 
  description = "Professional portfolio of Ram kumar, Junior Frontend Architect & UI/UX Engineer specializing in React, Next.js, complex animations, design systems, and frontend architecture.",
  canonical = "https://alexrivera.dev",
  keywords = "Frontend Architect, UI/UX Engineer, React Developer, Full Stack Developer, Portfolio, Framer Motion, Tailwind CSS",
  image = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
  author = "Ram"
}) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": author,
    "jobTitle": "Senior Frontend Architect & UI/UX Engineer",
    "url": canonical,
    "sameAs": [
      "https://github.com",
      "https://linkedin.com",
      "https://twitter.com"
    ],
    "knowsAbout": [
      "Software Engineering",
      "Human-Computer Interaction",
      "User Interface Design",
      "React",
      "Tailwind CSS",
      "Web Accessibility"
    ]
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={author} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:creator" content="@alexrivera" />

      {/* Robots and Accessibility */}
      <meta name="robots" content="index, follow" />
      <meta name="theme-color" content="#020617" />
      
      {/* Structured Schema Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default SEO;
