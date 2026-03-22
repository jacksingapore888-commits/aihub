'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Upload } from 'lucide-react';

export default function SubmitClient() {
  const t = useTranslations('submit');
  const [formData, setFormData] = useState({
    toolName: '',
    websiteUrl: '',
    category: '',
    pricingModel: '',
    description: '',
    tags: '',
    contactEmail: '',
    plan: 'basic',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log('Form data:', formData);
    setTimeout(() => {
      alert('This would redirect to Stripe checkout in production!');
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-[680px] mx-auto py-16 px-6">
      <div className="bg-bg-3 border border-border rounded-2xl p-9">
        <div className="text-2xl font-extrabold mb-1.5">{t('title')}</div>
        <div className="text-sm text-muted mb-8">{t('subtitle')}</div>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.toolName')}</label>
            <input type="text" name="toolName" value={formData.toolName} onChange={handleChange} placeholder={t('form.toolNamePlaceholder')} className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" required />
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.websiteUrl')}</label>
            <input type="url" name="websiteUrl" value={formData.websiteUrl} onChange={handleChange} placeholder="https://your-tool.com" className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.category')}</label>
              <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" required>
                <option value="">{t('form.categoryPlaceholder')}</option>
                <option value="AI Assistant">{t('categories.aiAssistant')}</option>
                <option value="Writing">{t('categories.writing')}</option>
                <option value="Coding">{t('categories.coding')}</option>
                <option value="Image Generation">{t('categories.imageGeneration')}</option>
                <option value="Video">{t('categories.video')}</option>
                <option value="Audio">{t('categories.audio')}</option>
                <option value="Data Analytics">{t('categories.dataAnalytics')}</option>
                <option value="Marketing">{t('categories.marketing')}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.pricingModel')}</label>
              <select name="pricingModel" value={formData.pricingModel} onChange={handleChange} className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" required>
                <option value="">{t('form.pricingPlaceholder')}</option>
                <option value="Free">{t('pricingModels.free')}</option>
                <option value="Freemium">{t('pricingModels.freemium')}</option>
                <option value="Subscription">{t('pricingModels.subscription')}</option>
                <option value="One-time Purchase">{t('pricingModels.oneTimePurchase')}</option>
              </select>
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.description')}</label>
            <textarea name="description" value={formData.description} onChange={handleChange} placeholder={t('form.descriptionPlaceholder')} className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition resize-vertical min-h-[90px]" required />
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.tags')}</label>
            <input type="text" name="tags" value={formData.tags} onChange={handleChange} placeholder={t('form.tagsPlaceholder')} className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" />
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.screenshot')}</label>
            <div className="border-2 border-dashed border-border rounded-lg py-6 px-4 text-center hover:border-primary transition cursor-pointer">
              <Upload className="w-7 h-7 mx-auto mb-2 text-muted" />
              <span className="text-sm text-muted">{t('form.screenshotText')}</span>
            </div>
          </div>
          <div className="mb-5">
            <label className="block text-xs font-semibold text-muted mb-1.5">{t('form.contactEmail')}</label>
            <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} placeholder="your@email.com" className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition" required />
          </div>
          <div className="bg-bg-2 border border-border rounded-xl p-5 mb-6">
            <div className="text-sm font-bold mb-3.5">{t('form.choosePlan')}</div>
            <div className="flex flex-col gap-2.5">
              <label className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:border-primary transition">
                <input type="radio" name="plan" value="basic" checked={formData.plan === 'basic'} onChange={handleChange} className="w-4 h-4" />
                <div>
                  <div className="text-sm font-semibold">{t('form.basicPlan')}</div>
                  <div className="text-xs text-muted">{t('form.basicPlanDesc')}</div>
                </div>
              </label>
              <label className="flex items-center gap-3 cursor-pointer p-3 border border-primary rounded-lg bg-primary/5 hover:bg-primary/10 transition">
                <input type="radio" name="plan" value="featured" checked={formData.plan === 'featured'} onChange={handleChange} className="w-4 h-4" />
                <div>
                  <div className="text-sm font-semibold">{t('form.featuredPlan')}</div>
                  <div className="text-xs text-muted">{t('form.featuredPlanDesc')}</div>
                </div>
              </label>
            </div>
          </div>
          <button type="submit" disabled={isSubmitting} className="w-full py-3.5 rounded-lg text-base font-semibold bg-gradient-to-br from-primary to-accent text-white hover:opacity-85 transition disabled:opacity-50">
            {isSubmitting ? 'Processing...' : t('form.submitButton')}
          </button>
          <p className="text-center text-xs text-muted mt-3">{t('form.paymentNote')}</p>
        </form>
      </div>
    </div>
  );
}
