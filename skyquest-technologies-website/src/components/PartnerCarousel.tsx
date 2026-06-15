'use client';

import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

const techCards = [
  { title: 'Microsoft Azure', logo: '/logos/azure.svg', desc: 'Enterprise cloud infrastructure, security, and automation foundation.' },
  { title: 'Power Platform', logo: '/logos/power-platform.svg', desc: 'Low-code automation, apps, and analytics that scale across enterprise.' },
  { title: 'Dynamics 365', logo: '/logos/dynamics.svg', desc: 'Sales, service, and business processes connected through Dataverse.' },
  { title: 'GitHub', logo: '/logos/github.svg', desc: 'DevOps, CI/CD, and version control built for Power Platform pipelines.' },
  { title: 'Azure DevOps', logo: '/logos/azure-devops.svg', desc: 'CI/CD pipelines, and administration for Power Platform.' },
  { title: 'HubSpot', logo: '/logos/hubspot.svg', desc: 'CRM integration and marketing automation aligned with Microsoft ecosystem.' },
  { title: 'Microsoft Copilot', logo: '/logos/microsoft-copilot.svg', desc: 'AI copilots that enhance productivity across Office and Dynamics.' },
  { title: 'Azure OpenAI', logo: '/logos/openai.svg', desc: 'Secure AI integration within Microsoft cloud for enterprise governance.' },
];

export default function PartnerCarousel() {
  return (
    <section
      id="partners"
      className="relative isolate text-white bg-fixed bg-cover bg-center py-20 overflow-hidden"
      style={{ backgroundImage: "url('/sections/solutions-background.jpeg')" }} // same background as Solutions
    >
      {/* contrast overlay */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 container">
        <h2 className="text-3xl font-semibold text-center mb-10">Trusted Platforms</h2>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 4000 }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
        >
          {techCards.map(card => (
            <SwiperSlide key={card.title}>
              <div className="relative h-[320px] bg-white/8 hover:bg-white/12 backdrop-blur-xl border border-white/15 rounded-2xl p-6 flex flex-col items-center text-center transition-all duration-300 shadow-[0_8px_24px_rgba(2,6,23,0.2)]">
                <div className="w-16 h-16 relative mb-4">
                  <Image src={card.logo} alt={card.title} fill className="object-contain opacity-90" sizes="64px" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{card.title}</h3>
                <p className="text-sm text-gray-200 leading-relaxed">{card.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* small overlap to remove any gap with the next section */}
      <div className="pointer-events-none h-0 -mb-12 md:-mb-16" />
    </section>
  );
}
