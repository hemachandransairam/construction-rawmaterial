import React from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

export const PolicyPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const { companySettings } = useStore();

  const titles: Record<string, string> = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    returns: 'Return & Refund Policy',
  };

  const title = titles[type || 'privacy'] || 'Policy';

  return (
    <div className="bg-brand-surface min-h-[70vh] py-14 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-sm space-y-5">
        <h1 className="font-display font-extrabold text-3xl text-brand-navy">{title}</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          This {title.toLowerCase()} applies to orders and enquiries placed with{' '}
          <strong>{companySettings.fullName}</strong>.
        </p>

        {type === 'privacy' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              We collect customer contact details, delivery addresses, and order history solely to
              process material orders, coordinate site delivery, and provide customer support.
            </p>
            <p>
              Payment transactions processed via online gateways are handled through encrypted
              provider checkout flows; sensitive payment credentials are never stored on our
              frontend.
            </p>
          </div>
        )}

        {type === 'terms' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              All material orders are subject to stock availability and delivery location
              confirmation. Heavy construction materials such as sand, aggregate, blocks, and steel
              may require vehicle-access and unloading confirmation prior to dispatch.
            </p>
            <p>
              Material calculator results are approximate estimates for planning purposes and do not
              replace structural engineering specifications.
            </p>
          </div>
        )}

        {type === 'returns' && (
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            <p>
              Please inspect delivered construction materials upon arrival at the site. Any transit
              damage or quantity discrepancy must be reported immediately to our support team at{' '}
              {companySettings.phone} or {companySettings.email}.
            </p>
            <p>
              Approved refunds for verified online payments are processed back to the original
              payment method after order review.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
