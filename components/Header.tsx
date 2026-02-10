
import React from 'react';
import { CVData } from '../types';
import { PROFILE_IMAGE_URL } from '../constants.ts';

interface HeaderProps {
  data: CVData;
}

const Header: React.FC<HeaderProps> = ({ data }) => {
  return (
    <header className="relative mb-4 border-b border-gray-100 pb-4">
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-l from-[#C7A969]/5 to-transparent pointer-events-none -z-10 rounded-2xl"></div>
      
      <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-center md:items-start text-right">
        {/* Profile Image */}
        <div className="relative shrink-0 z-20">
          <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-white shadow-sm">
            <img 
              src={PROFILE_IMAGE_URL} 
              alt={data.name} 
              className="w-full h-full object-cover block" 
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-1 flex flex-col justify-center w-full text-center md:text-right">
          <div className="mb-2">
            <h1 className="text-xl sm:text-3xl font-black text-[#22042C] mb-1 tracking-tight leading-tight">
              {data.name}
            </h1>
            <div className="text-[#C7A969] font-bold text-sm sm:text-base uppercase tracking-wide leading-none mb-2">
              {data.jobTitle}
            </div>
          </div>
          
          {/* Secondary Titles & Tagline */}
          <div className="flex flex-wrap gap-2 mb-3 justify-center md:justify-start">
            {data.secondaryTitles.map((t, i) => (
              <div key={i} className="relative group">
                <div className="absolute inset-0 bg-[#C7A969]/10 blur-sm rounded-full -z-10 group-hover:bg-[#C7A969]/20 transition-colors duration-300"></div>
                <span dir="ltr" className="bg-white text-[#C7A969] text-[10px] sm:text-[11px] px-2.5 py-1 rounded shadow-xs font-bold whitespace-nowrap uppercase tracking-wider flex items-center gap-1.5 relative z-10 border border-[#C7A969]/5">
                  <span className="text-[11px]">✓</span>
                  {t}
                </span>
              </div>
            ))}
          </div>

          {/* Contact Data */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-[13.5px] text-gray-700 mt-1">
            <a href={`tel:${data.contact.phone}`} className="flex items-center gap-2.5 justify-center md:justify-start hover:text-[#C7A969] transition-colors font-bold">
              <span className="w-6 h-6 bg-white border border-gray-50 rounded flex items-center justify-center shadow-xs shrink-0 text-[12px]">📞</span>
              <span dir="ltr" className="tracking-wide">{data.contact.phone}</span>
            </a>
            
            <a href={`mailto:${data.contact.email}`} className="flex items-center gap-2.5 justify-center md:justify-start hover:text-[#C7A969] transition-colors font-medium">
              <span className="w-6 h-6 bg-white border border-gray-50 rounded flex items-center justify-center shadow-xs shrink-0 text-[12px]">✉️</span>
              <span className="truncate">{data.contact.email}</span>
            </a>
            
            <div className="flex items-center gap-2.5 justify-center md:justify-start font-bold sm:col-span-2">
              <span className="w-6 h-6 bg-white border border-gray-50 rounded flex items-center justify-center shadow-xs shrink-0 text-[12px]">📍</span>
              <span className="tracking-tight">{data.contact.location}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
