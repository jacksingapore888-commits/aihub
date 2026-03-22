import { setRequestLocale } from 'next-intl/server';
import { getAllTools } from '@/lib/db';
import ToolsClient from '@/components/ToolsClient';

export default function ToolsPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const tools = getAllTools();
  return <ToolsClient tools={tools} />;
}
