
import React from 'react';

interface SkillCardProps {
  title: string;
  items?: string[];
  description?: string;
  isList?: boolean;
}

const getIcon = (title: string) => {
  const mapping: Record<string, string> = {
    "الامتثال وKYC": "🛡️",
    "الإجراءات المصرفية القضائية": "⚖️",
    "تحصيل ومعالجة الديون": "💰",
    "تشغيل العمليات": "⚙️",
    "التقارير والتحليلات": "📊",
    "الأنظمة والمنصات": "💻",
    "التواصل والتفاوض": "🤝",
    "الحوكمة وإدارة المخاطر": "🏛️",
    "Compliance & KYC": "🛡️",
    "Judicial Banking Procedures": "⚖️",
    "Debt Collection & Processing": "💰",
    "Operations Management": "⚙️",
    "Reporting & Analytics": "📊",
    "Systems & Platforms": "💻",
    "Communication & Negotiation": "🤝",
    "Governance & Risk": "🏛️",
    "الانضباط والدقة": "🎯",
    "العمل تحت الضغط": "⚡",
    "التواصل الفعّال": "💬",
    "التفاوض والإقناع": "🗣️",
    "اتخاذ القرار": "🧠",
    "السرية والموثوقية": "🔒",
    "العمل الجماعي": "👥",
    "المرونة والتكيف": "🔄",
    "التطوير المستمر": "📈",
    "القيادة والمسؤولية": "🎖️"
  };
  return mapping[title] || "✨";
};

const SkillCard: React.FC<SkillCardProps> = ({ title, items, description, isList = true }) => {
  const icon = getIcon(title);

  return (
    <div className="group relative h-full">
      <div className="relative h-full bg-white border border-gray-100 rounded-xl p-4 shadow-xs flex flex-col overflow-hidden hover:shadow-sm transition-all duration-300 border-r-[4px] border-r-[#22042C]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg shrink-0 shadow-inner group-hover:bg-[#22042C]/5 transition-colors">
            {icon}
          </div>
          <h3 className="font-bold text-[#22042C] text-[13.5px] leading-tight">
            {title}
          </h3>
        </div>
        
        <div className="flex-1">
          {isList && items ? (
            <ul className="space-y-1.5">
              {items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <div className="mt-2 w-1 h-1 rounded-full bg-[#C7A969] shrink-0 opacity-80"></div>
                  <span className="text-[12px] leading-snug text-gray-700 font-medium">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[#64748b] text-[12px] leading-relaxed text-justify italic pr-2 border-r-2 border-[#C7A969]/20">
              {description}
            </p>
          )}
        </div>

        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-[#C7A969] text-[9px] font-black uppercase tracking-widest">
            {isList ? "Pro Skill" : "Personal"}
          </span>
          <div className="flex -space-x-1.5 opacity-30">
            <div className="w-2 h-2 rounded-full bg-[#22042C]"></div>
            <div className="w-2 h-2 rounded-full bg-[#C7A969]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillCard;
