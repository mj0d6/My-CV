
import React from 'react';

interface SectionHeaderProps {
  label: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ label }) => {
  return (
    <div className="flex flex-col gap-1 mb-4 group">
      <div className="flex items-center gap-3">
        <h2 className="bg-[#22042C] text-white px-4 py-1.5 rounded-tr-xl rounded-bl-xl font-bold text-[13px] md:text-[14px] tracking-wide shadow transition-transform group-hover:scale-105">
          {label}
        </h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#C7A969] to-transparent opacity-30"></div>
      </div>
      <div className="w-12 h-0.5 bg-[#C7A969] rounded-full"></div>
    </div>
  );
};

export default SectionHeader;
