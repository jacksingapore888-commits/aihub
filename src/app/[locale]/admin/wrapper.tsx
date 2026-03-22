import { setRequestLocale } from 'next-intl/server';
import AdminPage from './client';

export default function AdminWrapper({ locale }: { locale: string }) {
  setRequestLocale(locale);
  return <AdminPage />;
}
