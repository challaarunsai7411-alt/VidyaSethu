import React from 'react';
import { BookOpen, Download } from 'lucide-react';

const Resources = () => {
  const templates = [
    { title: 'Foundational Numeracy: Subtraction', tags: ['Maths', 'Grade 3'], time: '40 mins',  lang: 'Telugu / English' },
    { title: 'Reading Comprehension: Stories', tags: ['Reading', 'Grade 4'], time: '30 mins', lang: 'English' },
    { title: 'Phonics Basics: Vowels', tags: ['Phonics', 'Grade 1-2'], time: '20 mins', lang: 'Hindi / English' }
  ];

  return (
    <div className="animate-fade">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-h2 text-ink mb-1">Resource Library</h2>
          <p className="text-muted text-sm">DIKSHA & NEP 2020 Aligned templates, cached offline</p>
        </div>
        <div className="badge badge-green flex items-center gap-2">
          <BookOpen size={14}/> 231 Templates Offline Ready
        </div>
      </div>

      <div className="grid gap-4 md:cols-3">
        {templates.map((tpl, idx) => (
          <div key={idx} className="card flex flex-col hover:border-accent group transition-all">
            <h4 className="font-bold mb-2 group-hover:text-accent">{tpl.title}</h4>
            <div className="flex gap-2 mb-4 flex-wrap">
              {tpl.tags.map(tag => <span key={tag} className="badge bg-bg2 text-muted">{tag}</span>)}
            </div>
            
            <div className="mt-auto pt-4 border-t border-border flex justify-between items-center text-sm text-muted">
              <span>{tpl.time} · {tpl.lang}</span>
              <button className="p-2 rounded hover:bg-bg2 text-ink transition-colors"><Download size={16}/></button>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 p-6 rounded-lg bg-accent2 text-accent flex gap-4 items-center">
        <div className="bg-white p-3 rounded-full shadow-sm"><BookOpen size={24}/></div>
        <div>
          <h4 className="font-bold">Adaptive Path Active</h4>
          <p className="text-sm opacity-80 mt-1">AI has placed Ayesha on the Fast-Track Numeracy path based on recent session logs. Top templates will automatically prioritize subtraction strategies.</p>
        </div>
      </div>
    </div>
  );
};

export default Resources;
