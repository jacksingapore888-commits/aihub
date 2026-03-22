import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AIHub - Discover the Latest AI Tools',
  description: 'Curated collection of the best new AI software to supercharge your productivity',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
