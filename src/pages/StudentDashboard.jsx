import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { fetchNCERTCurriculum } from '../services/dikshaApi';
import {
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart as ReBarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, CartesianGrid, Cell,
  LineChart, Line, AreaChart, Area
} from 'recharts';
import {
  Star, TrendingUp, BookOpen, AlertCircle, Award, Trophy, CheckCircle2,
  Clock, Play, Target, Zap, BookMarked, Video, FileText, Headphones,
  ChevronRight, Flame, BarChart2, Brain, RefreshCw, Lock, Filter,
  SortAsc, Search, Calendar, User
} from 'lucide-react';

/* ─────────────────────────────────────────────
   TAB CONSTANTS
───────────────────────────────────────────── */
const TABS = [
  { id: 'progress',    label: 'Progress',    icon: TrendingUp },
  { id: 'resources',   label: 'Resources',   icon: BookOpen   },
  { id: 'assignments', label: 'Assignments', icon: AlertCircle },
];

/* ─────────────────────────────────────────────
   MOCK DATA
───────────────────────────────────────────── */
const skillData = [
  { subject: 'Reading',   A: 85, fullMark: 100 },
  { subject: 'Maths',     A: 50, fullMark: 100 },
  { subject: 'Vocabulary',A: 75, fullMark: 100 },
  { subject: 'Puzzles',   A: 60, fullMark: 100 },
  { subject: 'Listening', A: 90, fullMark: 100 },
];

const streakData = [
  { day: 'Mon', minutes: 15, goal: 20 },
  { day: 'Tue', minutes: 30, goal: 20 },
  { day: 'Wed', minutes: 25, goal: 20 },
  { day: 'Thu', minutes: 10, goal: 20 },
  { day: 'Fri', minutes: 40, goal: 20 },
  { day: 'Sat', minutes: 5,  goal: 20 },
  { day: 'Sun', minutes: 0,  goal: 20 },
];

const weeklyTrendData = [
  { week: 'Wk 1', score: 58 },
  { week: 'Wk 2', score: 63 },
  { week: 'Wk 3', score: 70 },
  { week: 'Wk 4', score: 67 },
  { week: 'Wk 5', score: 74 },
  { week: 'Wk 6', score: 80 },
];

const subjectProgress = [
  { subject: 'Mathematics', progress: 50, color: 'var(--blue)',   icon: '🔢', total: 24, done: 12 },
  { subject: 'English',     progress: 75, color: 'var(--accent)', icon: '📖', total: 20, done: 15 },
  { subject: 'Science',     progress: 40, color: 'var(--amber)',  icon: '🔬', total: 30, done: 12 },
  { subject: 'Logic',       progress: 60, color: 'var(--purple)', icon: '🧩', total: 16, done: 10 },
];

const RESOURCES = [
  { id: 1, title: 'Fractions Made Easy',       subject: 'Mathematics', type: 'Video',    duration: '12 min', level: 'Beginner', icon: '🔢', locked: false, progress: 60  },
  { id: 2, title: 'Phonics & Word Building',    subject: 'English',     type: 'Audio',    duration: '8 min',  level: 'Beginner', icon: '🔤', locked: false, progress: 100 },
  { id: 3, title: 'Our Solar System',           subject: 'Science',     type: 'Reading',  duration: '15 min', level: 'Medium',   icon: '🚀', locked: false, progress: 0   },
  { id: 4, title: 'Pattern Recognition',        subject: 'Logic',       type: 'Exercise', duration: '10 min', level: 'Medium',   icon: '🧩', locked: false, progress: 30  },
  { id: 5, title: 'Story: The Clever Fox',      subject: 'English',     type: 'Reading',  duration: '6 min',  level: 'Beginner', icon: '📖', locked: false, progress: 0   },
  { id: 6, title: 'Advanced Algebra Concepts',  subject: 'Mathematics', type: 'Video',    duration: '20 min', level: 'Advanced', icon: '📐', locked: true,  progress: 0   },
  { id: 7, title: 'Food Chains & Ecosystems',   subject: 'Science',     type: 'Video',    duration: '14 min', level: 'Medium',   icon: '🌿', locked: false, progress: 0   },
  { id: 8, title: 'Critical Thinking Puzzles',  subject: 'Logic',       type: 'Exercise', duration: '18 min', level: 'Advanced', icon: '💡', locked: true,  progress: 0   },
];

const ASSIGNMENTS = [
  {
    id: 1, title: 'Subtraction Safari',     subject: 'Mathematics', type: 'Offline Game',
    status: 'Pending',     dueDate: 'Today',     icon: '🦁',
    mentor: 'Ms. Priya',   xp: 150,  desc: 'Complete 10 subtraction problems using the jungle game kit.',
  },
  {
    id: 2, title: 'English Reading Unit 2', subject: 'Vocabulary',  type: 'Voice Reading',
    status: 'In Progress', dueDate: 'Tomorrow',  icon: '🎙️',
    mentor: 'Mr. Arjun',   xp: 200,  desc: 'Read aloud pages 24–30 and record your voice. Submit the audio file.',
  },
  {
    id: 3, title: 'Identify Colors & Shapes',subject: 'Logic',      type: 'Puzzle',
    status: 'Completed',   dueDate: 'Mon',       icon: '🎨',
    mentor: 'Ms. Priya',   xp: 100,  desc: 'Sort the shape cards by color, then by number of sides.',
  },
  {
    id: 4, title: 'Solar System Model',      subject: 'Science',    type: 'Project',
    status: 'Pending',     dueDate: 'Fri',       icon: '🪐',
    mentor: 'Mr. Rajan',   xp: 300,  desc: 'Create a clay model of the solar system and label each planet.',
  },
  {
    id: 5, title: 'Story Writing – My Hero', subject: 'English',    type: 'Written',
    status: 'In Progress', dueDate: 'Thu',       icon: '✍️',
    mentor: 'Mr. Arjun',   xp: 180,  desc: 'Write a short story (150 words) about your real-life hero.',
  },
];

/* ─────────────────────────────────────────────
   HELPER: Animated Progress Bar
───────────────────────────────────────────── */
function AnimatedBar({ value, color, delay = 0 }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 120 + delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return (
    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700 ease-out"
        style={{ width: `${width}%`, background: color }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────
   HELPER: Stat Mini Card
───────────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, sub, accent }) {
  return (
    <div className="card glass-card p-4 flex items-center gap-4">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
           style={{ background: `${accent}22` }}>
        <Icon size={18} style={{ color: accent }} />
      </div>
      <div>
        <p className="text-xs text-muted uppercase tracking-wider font-medium">{label}</p>
        <p className="text-xl font-bold text-ink leading-tight">{value}</p>
        {sub && <p className="text-xs text-muted mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   RESOURCE TYPE CONFIG
───────────────────────────────────────────── */
const typeConfig = {
  Video:    { icon: Video,      color: 'var(--blue)',   badge: 'badge-blue'   },
  Audio:    { icon: Headphones, color: 'var(--accent)', badge: 'badge-green'  },
  Reading:  { icon: FileText,   color: 'var(--amber)',  badge: 'badge-amber'  },
  Exercise: { icon: Brain,      color: 'var(--purple)', badge: 'badge-purple' },
};

const levelColor = { Beginner: 'badge-green', Medium: 'badge-amber', Advanced: 'badge-red' };

/* ─────────────────────────────────────────────
   SECTION: PROGRESS
───────────────────────────────────────────── */
function ProgressSection() {
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <div className="flex flex-col gap-8 animate-fade">

      {/* ── Top stat row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon={Flame}    label="Day Streak"      value="7 🔥"  sub="Personal best!"       accent="var(--amber)"  />
        <StatCard icon={Trophy}   label="Total XP"        value="2,450" sub="+150 this week"        accent="var(--amber)"  />
        <StatCard icon={Target}   label="Avg. Score"      value="72%"   sub="↑ 8% vs last week"     accent="var(--blue)"   />
        <StatCard icon={Zap}      label="Lessons Done"    value="49"    sub="of 90 total"            accent="var(--accent)" />
      </div>

      {/* ── Charts row ── */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Radar */}
        <div className="card glass-card relative overflow-hidden flex flex-col">
          <div className="absolute top-[-30px] right-[-30px] w-32 h-32 bg-blue/10 rounded-full blur-[60px] pointer-events-none" />
          <p className="font-bold text-blue flex items-center gap-2 mb-1">
            <BarChart2 size={16} /> Skill Radar
          </p>
          <p className="text-xs text-muted mb-4">Click a skill to see details below</p>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillData}
                onClick={e => e?.activePayload && setActiveSkill(e.activePayload[0]?.payload)}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="subject"
                  tick={{ fill: 'var(--ink)', fontSize: 11, fontWeight: 600 }}
                  onClick={(_, idx) => setActiveSkill(skillData[idx])} style={{ cursor: 'pointer' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Ayesha" dataKey="A" stroke="var(--blue)" strokeWidth={3}
                  fill="var(--blue)" fillOpacity={0.35} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', backgroundColor: 'var(--bg2)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          {activeSkill && (
            <div className="mt-3 p-3 rounded-xl bg-blue/10 border border-blue/20 flex items-center justify-between text-sm animate-fade">
              <span className="font-semibold text-ink">{activeSkill.subject}</span>
              <span className="font-bold text-blue">{activeSkill.A}%</span>
            </div>
          )}
        </div>

        {/* Weekly Trend */}
        <div className="card glass-card relative overflow-hidden flex flex-col">
          <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-accent/10 rounded-full blur-[60px] pointer-events-none" />
          <p className="font-bold text-accent flex items-center gap-2 mb-1">
            <TrendingUp size={16} /> Weekly Score Trend
          </p>
          <p className="text-xs text-muted mb-4">Your overall performance over 6 weeks</p>
          <div className="w-full h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="var(--accent)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}   />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5} />
                <XAxis dataKey="week" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} domain={[40, 100]} tickFormatter={v => `${v}%`} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'var(--bg2)' }} formatter={v => [`${v}%`, 'Score']} />
                <Area type="monotone" dataKey="score" stroke="var(--accent)" strokeWidth={3} fill="url(#trendGrad)" dot={{ r: 5, fill: 'var(--accent)', strokeWidth: 0 }} activeDot={{ r: 7 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Daily streak bar chart ── */}
      <div className="card glass-card relative overflow-hidden">
        <div className="absolute top-[-20px] left-[-20px] w-32 h-32 bg-amber/10 rounded-full blur-[60px] pointer-events-none" />
        <p className="font-bold text-amber flex items-center gap-2 mb-1">
          <Award size={16} /> Daily Practice Streak
        </p>
        <p className="text-xs text-muted mb-4">Minutes studied per day. Gold bar = goal reached (20 min).</p>
        <div className="w-full h-52">
          <ResponsiveContainer width="100%" height="100%">
            <ReBarChart data={streakData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.6} />
              <XAxis dataKey="day" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={v => `${v}m`} />
              <RechartsTooltip cursor={{ fill: 'var(--amber)', opacity: 0.08 }}
                contentStyle={{ borderRadius: '12px', border: 'none', backgroundColor: 'var(--bg2)' }}
                formatter={v => [`${v} min`, 'Study time']} />
              <Bar dataKey="minutes" radius={[6, 6, 0, 0]}>
                {streakData.map((entry, i) => (
                  <Cell key={i} fill={entry.minutes >= entry.goal ? 'var(--amber)' : 'var(--border)'} />
                ))}
              </Bar>
            </ReBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Subject-by-subject progress ── */}
      <div className="card glass-card">
        <p className="font-bold text-ink flex items-center gap-2 mb-5">
          <BookMarked size={16} className="text-blue" /> Subject Completion
        </p>
        <div className="flex flex-col gap-5">
          {subjectProgress.map((s, i) => (
            <div key={s.subject}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{s.icon}</span>
                  <span className="font-semibold text-sm text-ink">{s.subject}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted">{s.done}/{s.total} lessons</span>
                  <span className="font-bold text-sm" style={{ color: s.color }}>{s.progress}%</span>
                </div>
              </div>
              <AnimatedBar value={s.progress} color={s.color} delay={i * 100} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION: RESOURCES
───────────────────────────────────────────── */
function ResourcesSection({ curriculum, loading }) {
  const [search, setSearch]           = useState('');
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterType, setFilterType]   = useState('All');
  const [sortBy, setSortBy]           = useState('default');

  const subjects = ['All', ...Array.from(new Set(RESOURCES.map(r => r.subject)))];
  const types    = ['All', ...Array.from(new Set(RESOURCES.map(r => r.type)))];

  const filtered = RESOURCES
    .filter(r => filterSubject === 'All' || r.subject === filterSubject)
    .filter(r => filterType    === 'All' || r.type    === filterType)
    .filter(r => r.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'progress') return b.progress - a.progress;
      if (sortBy === 'level')    return ['Beginner','Medium','Advanced'].indexOf(a.level) - ['Beginner','Medium','Advanced'].indexOf(b.level);
      return 0;
    });

  return (
    <div className="flex flex-col gap-6 animate-fade">

      {/* ── Live NCERT carousel ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-ink flex items-center gap-2">
            <BookOpen size={16} className="text-accent" /> Live NCERT Curriculum
          </p>
          <div className={`badge flex items-center gap-1.5 text-xs ${loading ? 'badge-amber' : 'badge-green'}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-amber animate-pulse' : 'bg-accent'}`} />
            {loading ? 'Syncing…' : 'DIKSHA Synced'}
          </div>
        </div>

        {loading ? (
          <div className="flex gap-4 overflow-x-hidden">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-60 h-40 card glass-card border border-white/5 animate-pulse flex-shrink-0" />
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory hide-scrollbars">
            {curriculum.map((item, i) => (
              <div key={i} className="w-60 snap-start flex-shrink-0 card glass-card p-4 flex flex-col justify-between hover:-translate-y-1 transition-transform cursor-pointer group relative overflow-hidden">
                <div className={`absolute top-[-16px] right-[-16px] w-20 h-20 ${item.bg || 'bg-accent/10'} rounded-full blur-[32px] pointer-events-none`} />
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="w-9 h-9 rounded-lg bg-bg flex items-center justify-center text-base border border-white/5">
                    {item.icon || '📚'}
                  </div>
                  <span className={`badge ${item.color?.includes('blue') ? 'badge-blue' : item.color?.includes('amber') ? 'badge-amber' : 'badge-green'} text-xs`}>
                    {item.type || 'Resource'}
                  </span>
                </div>
                <div className="relative z-10">
                  <h4 className="font-bold text-sm text-ink leading-snug line-clamp-2 mb-1">{item.name}</h4>
                  <p className="text-xs text-muted font-medium">{item.subject} • {item.gradeLevel?.[0]}</p>
                </div>
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity relative z-10">
                  <span className="text-xs font-semibold text-ink flex items-center gap-1">Open Module <Play size={10} /></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Search & Filters ── */}
      <div className="card glass-card p-4 flex flex-col gap-4">

        {/* Search row */}
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            className="w-full bg-bg border border-white/8 rounded-lg pl-9 pr-4 py-2 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-white/20 transition-colors"
            placeholder="Search resources…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Subject chips */}
        <div className="flex flex-col gap-2">
          <span className="text-[11px] text-muted uppercase tracking-wider font-medium">Subject</span>
          <div className="flex gap-1.5 flex-wrap">
            {subjects.map(s => (
              <button key={s}
                onClick={() => setFilterSubject(s)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 ${
                  filterSubject === s
                    ? 'bg-white/10 text-ink border border-white/20'
                    : 'text-muted hover:text-ink hover:bg-white/5 border border-transparent'
                }`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Type + Sort row */}
        <div className="flex flex-col sm:flex-row gap-4 sm:items-end justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-[11px] text-muted uppercase tracking-wider font-medium">Type</span>
            <div className="flex gap-1.5 flex-wrap">
              {types.map(tp => (
                <button key={tp}
                  onClick={() => setFilterType(tp)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 ${
                    filterType === tp
                      ? 'bg-white/10 text-ink border border-white/20'
                      : 'text-muted hover:text-ink hover:bg-white/5 border border-transparent'
                  }`}>
                  {tp}
                </button>
              ))}
            </div>
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-bg border border-white/8 rounded-lg px-3 py-1.5 text-xs text-muted focus:outline-none focus:border-white/20 cursor-pointer transition-colors self-end">
            <option value="default">Sort: Default</option>
            <option value="progress">Sort: Progress</option>
            <option value="level">Sort: Level</option>
          </select>
        </div>
      </div>

      {/* ── Resource cards grid ── */}
      {filtered.length === 0 ? (
        <div className="card glass-card p-10 text-center text-muted text-sm">
          No resources match your filters. Try adjusting them.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {filtered.map(r => {
            const Cfg  = typeConfig[r.type] || typeConfig.Reading;
            const TypeIcon = Cfg.icon;
            return (
              <div key={r.id}
                className={`card glass-card p-5 flex flex-col gap-4 transition-all hover:border-white/20 hover:-translate-y-0.5 ${r.locked ? 'opacity-60' : 'cursor-pointer'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-bg flex items-center justify-center text-xl flex-shrink-0 border border-white/5">
                      {r.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-ink leading-snug">{r.title}</h4>
                      <p className="text-xs text-muted mt-0.5">{r.subject}</p>
                    </div>
                  </div>
                  {r.locked && <Lock size={14} className="text-muted flex-shrink-0 mt-1" />}
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`badge ${Cfg.badge} flex items-center gap-1 text-xs`}>
                    <TypeIcon size={10} /> {r.type}
                  </span>
                  <span className={`badge ${levelColor[r.level]} text-xs`}>{r.level}</span>
                  <span className="text-xs text-muted ml-auto flex items-center gap-1">
                    <Clock size={10} /> {r.duration}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-muted mb-1.5">
                    <span>{r.progress === 100 ? '✅ Completed' : r.progress > 0 ? 'In progress' : 'Not started'}</span>
                    <span>{r.progress}%</span>
                  </div>
                  <AnimatedBar value={r.progress} color={Cfg.color} />
                </div>

                {!r.locked && (
                  <button className={`btn text-xs py-2 w-full flex items-center justify-center gap-1.5 ${r.progress === 100 ? 'btn-secondary' : 'btn-primary'}`}>
                    {r.progress === 100 ? <><RefreshCw size={11} /> Review again</> : r.progress > 0 ? <><Play size={11} /> Continue</> : <><Play size={11} /> Start</>}
                  </button>
                )}
                {r.locked && (
                  <button disabled className="btn btn-secondary text-xs py-2 w-full flex items-center justify-center gap-1.5 cursor-not-allowed opacity-50">
                    <Lock size={11} /> Unlock at Level 15
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION: ASSIGNMENTS
───────────────────────────────────────────── */
function AssignmentsSection() {
  const [filter, setFilter]         = useState('All');
  const [expanded, setExpanded]     = useState(null);
  const [mentorFilter, setMentorFilter] = useState('All');

  const statuses  = ['All', 'Pending', 'In Progress', 'Completed'];
  const mentors   = ['All', ...Array.from(new Set(ASSIGNMENTS.map(a => a.mentor)))];

  const filtered = ASSIGNMENTS
    .filter(a => filter       === 'All' || a.status === filter)
    .filter(a => mentorFilter === 'All' || a.mentor === mentorFilter);

  const counts = {
    All:         ASSIGNMENTS.length,
    Pending:     ASSIGNMENTS.filter(a => a.status === 'Pending').length,
    'In Progress': ASSIGNMENTS.filter(a => a.status === 'In Progress').length,
    Completed:   ASSIGNMENTS.filter(a => a.status === 'Completed').length,
  };

  const statusStyle = {
    Pending:      { color: 'var(--amber)',  badge: 'badge-amber', icon: Clock         },
    'In Progress':{ color: 'var(--blue)',   badge: 'badge-blue',  icon: Play          },
    Completed:    { color: 'var(--accent)', badge: 'badge-green', icon: CheckCircle2  },
  };

  return (
    <div className="flex flex-col gap-6 animate-fade">

      {/* ── Summary bar ── */}
      <div className="grid grid-cols-3 gap-3">
        {['Pending', 'In Progress', 'Completed'].map(s => {
          const cfg = statusStyle[s];
          const Icon = cfg.icon;
          const isActive = filter === s;
          return (
            <button key={s}
              onClick={() => setFilter(filter === s ? 'All' : s)}
              className={`card glass-card p-4 flex items-center gap-3 transition-all text-left border-l-2 ${
                isActive ? 'border-l-white/30' : 'border-l-transparent hover:border-l-white/10'
              }`}
              style={isActive ? { borderLeftColor: cfg.color } : {}}>
              <Icon size={16} style={{ color: cfg.color }} />
              <div>
                <p className="text-lg font-bold text-ink leading-tight">{counts[s]}</p>
                <p className="text-xs text-muted">{s}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Filters row ── */}
      <div className="card glass-card p-3 flex flex-wrap gap-x-4 gap-y-3 items-center">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-muted uppercase tracking-wider font-medium mr-1">Mentor</span>
          {mentors.map(m => (
            <button key={m}
              onClick={() => setMentorFilter(m)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 ${
                mentorFilter === m
                  ? 'bg-white/10 text-ink border border-white/20'
                  : 'text-muted hover:text-ink hover:bg-white/5 border border-transparent'
              }`}>
              {m}
            </button>
          ))}
        </div>

        <div className="w-px h-4 bg-white/10 hidden sm:block" />

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] text-muted uppercase tracking-wider font-medium mr-1">Status</span>
          {statuses.map(s => (
            <button key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-150 ${
                filter === s
                  ? 'bg-white/10 text-ink border border-white/20'
                  : 'text-muted hover:text-ink hover:bg-white/5 border border-transparent'
              }`}>
              {s}{s !== 'All' && <span className="opacity-50 ml-1">({counts[s]})</span>}
            </button>
          ))}
        </div>
      </div>

      {/* ── Assignment list ── */}
      {filtered.length === 0 ? (
        <div className="card glass-card p-10 text-center text-muted text-sm">
          No assignments match this filter.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(a => {
            const cfg  = statusStyle[a.status];
            const Icon = cfg.icon;
            const isOpen = expanded === a.id;

            return (
              <div key={a.id}
                className={`card glass-card overflow-hidden transition-all ${a.status === 'Completed' ? 'opacity-65' : ''}`}>

                {/* Header row — always visible, click to expand */}
                <button
                  className="w-full p-5 flex flex-col md:flex-row gap-4 md:items-center justify-between hover:bg-white/3 transition-colors text-left"
                  onClick={() => setExpanded(isOpen ? null : a.id)}>

                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-bg border border-white/5 flex-shrink-0 ${a.status === 'Completed' ? 'grayscale' : ''}`}>
                      {a.icon}
                    </div>
                    <div>
                      <h4 className={`font-bold text-base leading-snug mb-1 ${a.status === 'Completed' ? 'text-muted line-through' : 'text-ink'}`}>
                        {a.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                        <span className="bg-bg px-2 py-0.5 rounded border border-white/5">{a.subject}</span>
                        <span>•</span>
                        <span>{a.type}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><User size={10}/> {a.mentor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 md:justify-end flex-shrink-0">
                    <div className="text-right">
                      <span className={`badge ${cfg.badge} flex items-center gap-1 text-xs mb-1`}>
                        <Icon size={10} /> {a.status}
                      </span>
                      <p className="text-xs text-muted flex items-center gap-1 justify-end">
                        <Calendar size={10} /> Due: {a.dueDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber">
                      <Star size={13} fill="currentColor" /> {a.xp} XP
                    </div>
                    <ChevronRight size={16} className={`text-muted transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                  </div>
                </button>

                {/* Expanded details */}
                {isOpen && (
                  <div className="px-5 pb-5 border-t border-white/5 pt-4 flex flex-col md:flex-row gap-4 md:items-center justify-between animate-fade">
                    <p className="text-sm text-muted leading-relaxed max-w-lg">{a.desc}</p>
                    <div className="flex gap-2 flex-shrink-0">
                      {a.status !== 'Completed' ? (
                        <>
                          <button className="btn btn-secondary text-xs px-4 py-2">
                            View Details
                          </button>
                          <button className={`btn btn-primary text-xs px-5 py-2 flex items-center gap-1.5 ${a.status === 'Pending' ? 'shadow-[0_0_12px_rgba(245,158,11,0.2)]' : ''}`}>
                            <Play size={11}/> {a.status === 'Pending' ? 'Start' : 'Continue'}
                          </button>
                        </>
                      ) : (
                        <button className="btn btn-secondary text-xs px-4 py-2 flex items-center gap-1.5 cursor-default">
                          <CheckCircle2 size={11} /> Done
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   ROOT: StudentDashboard
───────────────────────────────────────────── */
const StudentDashboard = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('progress');

  // DIKSHA state
  const [curriculum, setCurriculum] = useState([]);
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    fetchNCERTCurriculum('5').then(data => {
      setCurriculum(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="animate-fade pb-16 w-full max-w-5xl mx-auto">

      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-h2 text-ink mb-1">Welcome back, Ayesha! 👋</h2>
          <p className="text-muted text-sm font-mono tracking-wide uppercase">Level 12 • 🌟 2,450 XP</p>
        </div>
        <div className="badge badge-amber flex items-center gap-2 py-2 px-4 text-base shadow-sm">
          <Trophy size={18} fill="currentColor" /> Daily Quest: Play 1 Math Game
        </div>
      </div>

      {/* ── Tab Navigation ── */}
      <div className="flex gap-0 mb-8 border-b border-white/8 w-full">
        {TABS.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                isActive ? 'text-ink' : 'text-muted hover:text-ink'
              }`}>
              <Icon size={14} />
              {tab.label}
              {tab.id === 'assignments' && (
                <span className="ml-0.5 w-4 h-4 rounded-full bg-amber/20 text-amber text-[10px] font-bold flex items-center justify-center leading-none border border-amber/30">
                  {ASSIGNMENTS.filter(a => a.status !== 'Completed').length}
                </span>
              )}
              {/* active underline */}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-accent" />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Tab Content ── */}
      {activeTab === 'progress'    && <ProgressSection />}
      {activeTab === 'resources'   && <ResourcesSection curriculum={curriculum} loading={loading} />}
      {activeTab === 'assignments' && <AssignmentsSection />}
    </div>
  );
};

export default StudentDashboard;
