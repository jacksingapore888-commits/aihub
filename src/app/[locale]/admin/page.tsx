import { setRequestLocale } from 'next-intl/server';
import AdminClient from './client';

export default function AdminPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return <AdminClient />;
}
