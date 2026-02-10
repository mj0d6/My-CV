
import React from 'react';

interface ExperienceItemProps {
  title: string;
  subtitle: string;
  company: string;
  period: string;
  description: string[];
  skills?: string[];
  relatedAwards?: string[];
  licenses?: string[];
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ title, subtitle, company, period, description, skills, relatedAwards, licenses }) => {
  return (
    <article className="relative bg-white border border-[#eadfd0] rounded-2xl p-5 sm:p-8 overflow-hidden shadow-xs hover:shadow-sm transition-all duration-300 break-inside-avoid group">
      <div className="absolute top-0 bottom-0 right-0 w-2 bg-gradient-to-b from-[#C7A969] to-[#f1e7cf] group-hover:from-[#22042C] transition-all duration-500"></div>
      
      <div className="pr-3 sm:pr-5">
        <h3 className="text-[#22042C] font-black text-[20px] mb-1.5 leading-snug">
          {title}
        </h3>
        <div className="font-poppins text-[#7a6b8e] text-[13.5px] mb-4">{subtitle}</div>
        
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5">
          <div className="text-[#004630] font-bold text-[15px] bg-green-50 px-4 py-1.5 rounded border border-green-100">
            {company}
          </div>
          <div className="text-gray-400 text-[13px] italic">{period}</div>
        </div>
        
        <div className="space-y-4 mb-6">
          {description.map((para, index) => (
            <p key={index} className="text-gray-700 text-[14.5px] leading-relaxed text-justify">
              {para}
            </p>
          ))}
        </div>

        {/* المهارات المتعلقة بالخبرة */}
        {skills && skills.length > 0 && (
          <div className="mt-5 pt-5 border-t border-gray-100">
            <h4 className="text-[#22042C] font-bold text-[14px] mb-3 flex items-center gap-2.5">
              <span className="text-xl">🛠️</span> المهارات المكتسبة:
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, i) => (
                <span key={i} className="text-[12.5px] font-bold bg-[#F0F4F8] text-[#22042C] px-3.5 py-1.5 rounded-lg border border-gray-100">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* التكريمات المتعلقة بالخبرة */}
        {relatedAwards && relatedAwards.length > 0 && (
          <div className="mt-5 pt-5 border-t border-gray-100">
            <h4 className="text-[#C7A969] font-bold text-[14px] mb-3 flex items-center gap-2.5">
              <span className="text-xl">🏆</span> التكريمات والإنجازات:
            </h4>
            <div className="space-y-2.5">
              {relatedAwards.map((award, i) => (
                <div key={i} className="flex items-start gap-2.5 text-[13.5px] text-gray-700 font-medium">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C7A969] shrink-0"></div>
                  <span>{award}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* التراخيص */}
        {licenses && licenses.length > 0 && (
          <div className="mt-5 pt-5 border-t border-gray-100 flex flex-wrap gap-2.5">
            {licenses.map((lic, i) => (
              <span key={i} className="text-[12.5px] font-bold bg-[#F9F6F0] text-[#967d3e] px-4 py-1.5 rounded-full border border-[#C7A969]/20 flex items-center gap-2.5">
                <span className="text-[16px]">📜</span> {lic}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

export default ExperienceItem;
