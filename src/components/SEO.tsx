import { Helmet } from 'react-helmet-async';
import type { PageSEO } from '../lib/constants';

type SEOProps = {
  page: PageSEO;
  children?: React.ReactNode;
};

export default function SEO({ page, children }: SEOProps) {
  const canonical = `https://yaarwingame.com${page.slug}`;
  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="keywords" content="YaarWin Game, Yaar Win Game, YaarWin Game APK, YaarWin Login, YaarWin Register, YaarWin App Download" />
      <link rel="canonical" href={canonical} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      {children}
    </Helmet>
  );
}
