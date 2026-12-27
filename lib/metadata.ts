import type { Metadata } from 'next';
import heroImage from '@/public/hero.webp';
import { description, siteTitle, siteUrl } from '@/lib/layout.shared';

const previewImage = {
  url: new URL('/hero.webp', siteUrl).href,
  width: heroImage.width,
  height: heroImage.height,
  alt: siteTitle,
};

export const siteOpenGraph = {
  title: siteTitle,
  description,
  url: `${siteUrl}/`,
  siteName: 'LunaBox',
  locale: 'zh_CN',
  type: 'website',
  images: [previewImage],
} satisfies NonNullable<Metadata['openGraph']>;

export const siteTwitter = {
  card: 'summary_large_image',
  title: siteTitle,
  description,
  images: [previewImage],
} satisfies NonNullable<Metadata['twitter']>;
