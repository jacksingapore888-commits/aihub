import { setRequestLocale } from 'next-intl/server';
import SubmitClient from './client';

export default function SubmitPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  return <SubmitClient />;
}
