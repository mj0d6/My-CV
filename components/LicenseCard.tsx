
import React from 'react';

interface LicenseCardProps {
  title: string;
  issuer: string;
}

const LicenseCard: React.FC<LicenseCardProps> = ({ title, issuer }) => {
  return (
    <div className="relative group bg-white border border-[#C7A969]/15 rounded-lg p-4 shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-between h-full w-full break-inside-avoid overflow-hidden border-r-4 border-r-[#C7A969]">
      <div className="absolute top-0 left-0 w-10 h-10 bg-[#C7A969]/5 rounded-br-full pointer-events-none"></div>
      
      <div className="relative z-10 text-right h-full flex flex-col">
        <h4 className="text-[#22042C] font-black text-[13.5px] leading-tight mb-3 min-h-[2.5em]">
          {title}
        </h4>
        
        <div className="w-8 h-[1px] bg-[#C7A969]/30 mb-3"></div>

        <div className="mt-auto">
          <p className="text-[#967d3e] text-[11.5px] font-medium uppercase tracking-tight opacity-95">
            {issuer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default LicenseCard;
