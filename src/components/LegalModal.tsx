import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { STUDIO_PROFILE } from '../data/studioData';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

/**
 * Accessible Privacy Policy and Terms & Conditions modal dialog.
 */
export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  useEffect(() => {
    if (!docType) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl rounded-sm bg-[#F7F4EE] dark:bg-[#141418] border hairline-gold shadow-2xl p-6 sm:p-8 my-auto max-h-[85vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b hairline-gold">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A7B1C] dark:text-[#D4AF37]">
              {STUDIO_PROFILE.name}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#18181B] dark:text-[#F8F7F4]"
            >
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal document"
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm border hairline-gold text-[#18181B] dark:text-[#F8F7F4] hover:border-[#D4AF37] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {isPrivacy ? (
          <div className="space-y-4 text-sm text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed">
            <p>
              At {STUDIO_PROFILE.name} ({STUDIO_PROFILE.city}), we respect the privacy
              of every couple, family, and commercial partner who contacts our studio.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              1. Information You Provide
            </h3>
            <p>
              Booking inquiry details—including your name, phone or WhatsApp number,
              preferred date, event city, and session notes—are sanitized client-side
              and used strictly to check studio availability and prepare your requested
              quote. We do not sell, rent, or broker client contact records to third
              parties.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              2. Photographic Privacy &amp; Archival Storage
            </h3>
            <p>
              Private family and newborn portraits are archived on encrypted studio
              drives and shared only via password-protected client galleries unless
              explicit portfolio publication consent is granted in your booking
              agreement.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              3. Contact for Data Requests
            </h3>
            <p>
              To update or request removal of your inquiry details, contact{' '}
              {STUDIO_PROFILE.email} or call {STUDIO_PROFILE.phoneDisplay}.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-[#3F3F46] dark:text-[#D4D4D8] leading-relaxed">
            <p>
              These terms outline booking, copyright, and delivery standards for
              commissions with {STUDIO_PROFILE.name}, {STUDIO_PROFILE.city}.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              1. Date Reservation &amp; Retainer
            </h3>
            <p>
              Event dates are confirmed upon signing a written photography agreement
              and receipt of the booking retainer. Travel and accommodation for
              outstation destination weddings outside Jaipur are billed at actuals
              unless included in your custom package.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              2. Copyright &amp; Personal Usage Rights
            </h3>
            <p>
              All photographs and films showcased on this website remain the exclusive
              copyright of {STUDIO_PROFILE.name}. Unauthorized downloading,
              reproduction, or commercial redistribution is prohibited. Clients receive
              full personal printing and sharing licenses for their delivered galleries.
            </p>
            <h3 className="font-editorial text-lg text-[#18181B] dark:text-[#F8F7F4]">
              3. Delivery Timelines
            </h3>
            <p>
              Curated wedding preview selects are delivered within 7 business days.
              Complete edited galleries, cinema wedding films, and handcrafted flush-mount
              albums are delivered within the schedule specified in your contract.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
