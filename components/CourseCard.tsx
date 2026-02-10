
import React from 'react';

interface CourseCardProps {
  title: string;
  subtitle: string;
  issuer: string;
  details?: string[];
}

const CourseCard: React.FC<CourseCardProps> = ({ title, issuer }) => {
  return (
    <div className="bg-white border border-[#C7A969]/15 rounded-lg p-3 shadow-xs hover:shadow-sm transition-all duration-300 flex flex-col justify-center min-h-[85px] border-r-4 border-r-[#C7A969] break-inside-avoid">
      <div className="text-right">
        <h4 className="text-[#22042C] font-bold text-[12.5px] leading-snug mb-1.5">
          {title}
        </h4>
        <p className="text-[#967d3e] text-[11px] font-bold uppercase tracking-tight opacity-90">
          {issuer}
        </p>
      </div>
    </div>
  );
};

export default CourseCard;
