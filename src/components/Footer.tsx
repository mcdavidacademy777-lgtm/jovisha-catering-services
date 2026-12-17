import {
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-[#C89B54]/30 bg-[#2C1810] pb-20 text-white sm:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          {/* Crest + Brand + Adenta Location */}
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-2 ring-[#C89B54] shadow-gold-glow">
              <img
                src={BRAND_INFO.logoSrc}
                alt={`${BRAND_INFO.name} crest logo`}
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold leading-tight text-white">
                {BRAND_INFO.name}
              </h2>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#DCEEFB]/85">
                <MapPin className="h-3.5 w-3.5 text-[#E6C587]" />
                <span>Adenta, Accra, Ghana</span>
              </p>
            </div>
          </div>

          {/* Direct WhatsApp / Call + Social Links */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#A83B57] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#C65370]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp 024 6521157</span>
            </a>

            <a
              href="tel:+233246521157"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C587]/35 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#E6C587] transition-colors hover:bg-[#E6C587] hover:text-[#2C1810]"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call</span>
            </a>

            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Jovisha Catering Services on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#DCEEFB] transition-colors hover:border-[#E6C587] hover:text-[#E6C587]"
            >
              <Instagram className="h-4 w-4" />
            </a>

            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Jovisha Catering Services on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#DCEEFB] transition-colors hover:border-[#E6C587] hover:text-[#E6C587]"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/12 pt-5 text-xs text-[#DCEEFB]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>Adenta, Accra · Prices in GH₵ · WhatsApp 024 6521157</p>
        </div>
      </div>
    </footer>
  );
}
