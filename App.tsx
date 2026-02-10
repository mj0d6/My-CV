
import React, { useState, useEffect } from 'react';
import SectionHeader from './components/SectionHeader.tsx';
import ExperienceItem from './components/ExperienceItem.tsx';
import SkillCard from './components/SkillCard.tsx';
import LicenseCard from './components/LicenseCard.tsx';
import CourseCard from './components/CourseCard.tsx';
import CoverLetter from './components/CoverLetter.tsx';
import Header from './components/Header.tsx';
import AwardCard from './components/AwardCard.tsx';
import { cvData, PROFILE_IMAGE_URL } from './constants.ts';

const App: React.FC = () => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const data = cvData[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    setLang(prev => prev === 'ar' ? 'en' : 'ar');
  };

  return (
    <div className="min-h-screen flex flex-col items-center">
      
      {/* Navigation Bar */}
      <nav className="w-full bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm no-print sticky top-0 z-50">
        <div className="max-w-[1200px] mx-auto px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-2">
            <img 
              src={PROFILE_IMAGE_URL} 
              className="w-8 h-8 rounded-full object-cover border border-[#C7A969]/30" 
              alt="Profile" 
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="text-[#22042C] font-black text-[11px] leading-tight">{data.name}</span>
              <span className="text-[#C7A969] text-[9px] font-bold uppercase tracking-widest">{data.jobTitle}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button onClick={() => window.print()} className="bg-[#22042C] text-white px-3 md:px-4 py-1.5 rounded-lg font-bold text-[10px] md:text-[11px] shadow-lg hover:bg-[#3B0E49] transition-all transform hover:scale-105 flex items-center gap-2">
              <span>🖨️</span> <span>تحميل PDF</span>
            </button>
            <a href={data.contact.wordUrl} download className="bg-[#2B579A] text-white px-3 md:px-4 py-1.5 rounded-lg font-bold text-[10px] md:text-[11px] shadow-lg hover:bg-[#1E3E6D] transition-all transform hover:scale-105 flex items-center gap-2">
              <span>📝</span> <span>تحميل Word</span>
            </a>
            <button onClick={toggleLang} className="bg-white text-[#22042C] px-3 py-1.5 rounded-full font-bold text-[10px] md:text-[11px] shadow-sm border border-gray-200 flex items-center gap-1.5 hover:bg-gray-50 transition-colors">
              <span>🌐</span> <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Continuous Container */}
      <main className={`cv-container ${lang === 'en' ? 'font-poppins' : ''}`}>
        
        {/* Header Section */}
        <Header data={data} />

        {/* Professional Summary & Career Objective */}
        <div className="grid grid-cols-1 gap-6 mt-6">
          <section className="avoid-break relative">
            <SectionHeader label={data.labels.summary} />
            <div className="bg-gray-50/50 border border-gray-100 p-5 rounded-xl text-[14.5px] leading-relaxed text-justify whitespace-pre-line text-gray-800 shadow-sm">
              {data.summary}
            </div>
          </section>

          <section className="avoid-break relative">
            <SectionHeader label={data.labels.careerObjective} />
            <div className="bg-[#C7A969]/5 border border-[#C7A969]/10 p-5 rounded-xl text-[14.5px] leading-relaxed text-justify whitespace-pre-line text-gray-800 shadow-sm">
              {data.careerObjective}
            </div>
          </section>
        </div>

        {/* Cover Letter Section */}
        <section className="avoid-break mt-10">
          <SectionHeader label={data.labels.coverLetter} />
          <div className="bg-gray-50/30 p-8 rounded-2xl border border-dashed border-gray-200 shadow-inner">
            <CoverLetter content={data.coverLetter} name={data.name} />
          </div>
        </section>

        <div className="h-12"></div>
        <div className="w-full h-px bg-gray-100"></div>
        <div className="h-10"></div>

        {/* Experience Section */}
        <section className="space-y-8">
          <SectionHeader label={data.labels.experience} />
          {data.experience.map((exp, idx) => (
            <ExperienceItem key={idx} {...exp} />
          ))}
        </section>

        <div className="h-10"></div>

        {/* Skills & Education Section */}
        <div className="grid grid-cols-1 gap-10">
          <section>
            <SectionHeader label={data.labels.specializedSkills} />
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {data.specializedSkills.map((skill, idx) => (
                <SkillCard key={idx} title={skill.title} items={skill.items} isList={true} />
              ))}
            </div>
          </section>

          <section className="avoid-break">
            <SectionHeader label={data.labels.education} />
            <div className="bg-white border border-gray-100 p-6 rounded-xl flex items-center gap-5 shadow-xs border-r-4 border-r-[#22042C]">
              <div className="w-14 h-14 bg-[#22042C] text-white rounded-xl flex items-center justify-center text-3xl shrink-0">🎓</div>
              <div>
                <h4 className="font-bold text-[#22042C] text-[17px] leading-tight">{data.education}</h4>
                <p className="text-gray-500 text-sm mt-1">{lang === 'ar' ? 'درجة البكالوريوس' : "Bachelor's Degree"}</p>
              </div>
            </div>
          </section>
        </div>

        <div className="h-10"></div>

        {/* Certifications Section */}
        <section>
          <SectionHeader label={data.labels.certificates} />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {data.certificates.map((cert, idx) => (
              <LicenseCard key={idx} {...cert} />
            ))}
          </div>
        </section>

        <div className="h-10"></div>

        {/* Training Courses */}
        <section>
          <SectionHeader label={data.labels.courses} />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {data.courses.map((course, idx) => (
              <CourseCard key={idx} {...course} />
            ))}
          </div>
        </section>

        <div className="h-10"></div>

        {/* Awards & Languages Section - Matched to Screenshot */}
        <section className="space-y-10">
          <div>
            <SectionHeader label={data.labels.awards} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.awards.map((award, idx) => (
                <AwardCard key={idx} {...award} />
              ))}
            </div>
          </div>

          <div>
            <SectionHeader label={data.labels.languages} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.languages.map((l, i) => (
                <div key={i} className="flex justify-between items-center px-6 py-5 bg-[#22042C] text-white rounded-xl shadow-md border-r-4 border-r-[#C7A969]">
                   <span className="font-black text-[17px] tracking-wide">{l.name}</span>
                   <span className="text-[#C7A969] font-bold uppercase text-[11px] tracking-tighter">
                     {l.level}
                   </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer Info */}
        <footer className="mt-20 pt-10 border-t border-gray-50 text-center no-print">
           <p className="text-gray-400 text-xs font-medium">© {new Date().getFullYear()} {data.name} — {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'All Rights Reserved'}</p>
        </footer>

      </main>

    </div>
  );
};

export default App;
