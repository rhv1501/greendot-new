import { MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '@/data/greendot';

export function FloatingContactBar() {
  return (
    <div
      aria-label="Quick contact options"
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-6 sm:right-6"
      style={{
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
    >
      <a
        href={BRAND.phoneHref}
        aria-label={`Call ${BRAND.phoneDisplay}`}
        className="gd-interactive inline-flex min-h-[46px] items-center gap-2 rounded-[2px] border border-[var(--gd-hairline)] bg-[var(--gd-bg-alabaster)] px-4 py-2.5 text-[0.8125rem] font-semibold text-[var(--gd-ink)] shadow-md hover:border-[var(--gd-ink)] hover:bg-white"
      >
        <Phone size={16} aria-hidden="true" className="text-[var(--gd-accent)]" />
        <span>Call</span>
      </a>

      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${BRAND.phoneDisplay})`}
        className="gd-interactive inline-flex min-h-[46px] items-center gap-2 rounded-[2px] bg-[#1B4D3E] px-4 py-2.5 text-[0.8125rem] font-semibold text-[#F7F5F0] shadow-md hover:bg-[#143B2F]"
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

