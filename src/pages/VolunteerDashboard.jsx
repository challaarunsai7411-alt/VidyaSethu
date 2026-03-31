import React from 'react';
import { 
  ComposedChart, Line, Area, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  BarChart as ReBarChart
} from 'recharts';
import { Award, Share2, Flame, TrendingUp, Activity } from 'lucide-react';

const VolunteerDashboard = () => {
  // Mock Data for the cohort progression
  const cohortProgress = [
    { student: 'Ayesha (6th)', baseline: 2.0, current: 4.5, target: 6.0 },
    { student: 'Rahul (4th)', baseline: 2.5, current: 3.8, target: 4.0 },
    { student: 'Sunita (3rd)', baseline: 1.0, current: 2.5, target: 3.0 },
    { student: 'Karan (5th)', baseline: 3.0, current: 4.2, target: 5.0 },
  ];

  // Mock Data for weekly sessions logged
  const sessionActivity = [
    { week: 'Wk 1', hours: 2.5 },
    { week: 'Wk 2', hours: 3.0 },
    { week: 'Wk 3', hours: 2.0 },
    { week: 'Wk 4', hours: 4.5 },
    { week: 'Wk 5', hours: 3.5 },
    { week: 'Wk 6', hours: 5.0 },
  ];

  return (
    <div className="animate-fade">
      <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-h2 text-ink mb-1">My Impact</h2>
          <p className="text-muted text-sm border-l-4 border-accent pl-3 mt-2 font-medium italic">
            "Solving the invisible effort problem. Turn goodwill into visible pride."
          </p>
        </div>
        <div className="bg-purple/10 text-purple border border-purple/20 px-4 py-2 rounded-lg flex items-center gap-3">
          <Award size={20} />
          <div>
            <div className="text-xs font-mono uppercase tracking-wider font-bold">Percentile Rank</div>
            <div className="text-sm">Top 5% of Volunteers</div>
          </div>
        </div>
      </div>

      <div className="grid md:cols-3 gap-4 mb-8">
        {/* Metric 1 */}
        <div className="card glass-card relative overflow-hidden group">
          <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-accent/10 rounded-full blur-xl group-hover:bg-accent/20 transition-all"></div>
          <p className="eyebrow text-muted">Active Cohort Size</p>
          <div className="text-text-h1 font-serif text-5xl font-bold text-ink mt-2">4</div>
          <p className="text-sm mt-4 badge badge-green inline-flex">Consistent Sessions</p>
        </div>

        {/* Metric 2 */}
        <div className="card glass-card relative overflow-hidden group">
          <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-amber/10 rounded-full blur-xl group-hover:bg-amber/20 transition-all"></div>
          <p className="eyebrow text-muted">Avg Level Improvement</p>
          <div className="text-text-h1 font-serif text-5xl font-bold text-amber mt-2">+1.8</div>
          <p className="text-sm mt-4 text-muted">Grades gained (Mean)</p>
        </div>

        {/* Metric 3 */}
        <div className="card glass-card relative overflow-hidden group border-purple/30">
          <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-purple/10 rounded-full blur-xl group-hover:bg-purple/20 transition-all"></div>
          <p className="eyebrow text-muted">Total Hours Volunteered</p>
          <div className="text-text-h1 font-serif text-5xl font-bold text-purple mt-2">20.5</div>
          <p className="text-sm mt-4 text-purple font-mono">100 Hour Milestone Active</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Composed Chart: Cohort Trajectory */}
        <div className="card glass-card flex flex-col">
          <div className="mb-4">
            <h4 className="font-bold flex items-center gap-2">
              <TrendingUp size={16} className="text-accent"/> Cohort Learning Trajectory
            </h4>
            <p className="text-xs text-muted">Visualizing exactly how much you've helped your students grow from day one.</p>
          </div>
          <div className="h-64 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={cohortProgress} margin={{ top: 10, right: 10, bottom: -10, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)"/>
                <XAxis dataKey="student" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="var(--muted)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={val => `Gr ${val}`}/>
                <RechartsTooltip cursor={{fill: 'var(--bg2)', opacity: 0.5}} contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }}/>
                
                <Area type="monotone" dataKey="baseline" name="Starting Grade Level" fill="var(--muted)" stroke="var(--muted)" opacity={0.3} />
                <Bar dataKey="current" barSize={20} name="Current Reading Level" fill="var(--accent)" radius={[4, 4, 0, 0]} />
                <Line type="step" dataKey="target" name="State Target Level" stroke="var(--amber)" strokeWidth={2} dot={false} strokeDasharray="4 4" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Weekly Session Activity */}
        <div className="card glass-card flex flex-col">
          <div className="mb-4">
            <h4 className="font-bold flex items-center gap-2">
              <Activity size={16} className="text-blue"/> Weekly Offline Engagement
            </h4>
            <p className="text-xs text-muted">Hours synced from your 60-second offline logs.</p>
          </div>
          <div className="h-64 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <ReBarChart data={sessionActivity} margin={{ top: 10, right: 10, bottom: -10, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)"/>
                <XAxis dataKey="week" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                <YAxis stroke="var(--muted)" fontSize={10} tickLine={false} axisLine={false} tickFormatter={val => `${val}h`} />
                <RechartsTooltip cursor={{fill: 'var(--bg2)', opacity: 0.5}} contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }} />
                
                <Bar dataKey="hours" name="Hours Taught" fill="var(--blue)" radius={[6, 6, 0, 0]}>
                  {/* Pseudo Gradient Effect possible by mapping if needed, simplified here */}
                </Bar>
              </ReBarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid md:cols-2 gap-6">
        {/* Burnout Prevention Layer */}
        <div className="card border-none shadow-none flex p-6 gap-6 items-center" style={{ backgroundColor: 'var(--purple-light)' }}>
          <div className="bg-white p-4 rounded-xl shadow-sm text-purple">
            <Award size={32} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-purple text-xl">Top Contributor Milestone</h4>
            <p className="text-sm mt-1" style={{ color: 'rgba(91, 46, 135, 0.7)' }}>Your verified social impact certificate is ready for your resume.</p>
          </div>
          <div>
            <button className="btn btn-primary whitespace-nowrap" style={{ backgroundColor: 'var(--purple)', borderColor: 'var(--purple)' }}>
              <Share2 size={16} /> Share to LinkedIn
            </button>
          </div>
        </div>

        {/* Streak Component */}
        <div className="card flex gap-6 items-center flex-wrap glass-card">
          <div className="w-20 h-20 rounded-full border-4 flex items-center justify-center text-2xl font-bold shadow-sm" style={{ borderColor: 'var(--amber)', color: 'var(--amber)' }}>
            <Flame size={24} className="mr-1" /> 6<span className="text-xs ml-0.5">wks</span>
          </div>
          <div className="flex-1 min-w-[200px]">
            <h4 className="font-bold text-lg text-ink">Unstoppable Educator</h4>
            <p className="text-sm text-muted mb-2">You've logged a session for 6 consecutive weeks!</p>
            <div className="w-full bg-bg2 h-2 rounded-full overflow-hidden">
              <div className="h-full w-[75%] rounded-full" style={{ backgroundColor: 'var(--amber)' }}></div>
            </div>
            <div className="text-xs text-right mt-1 text-muted font-mono">2 weeks to <strong style={{ color: 'var(--amber)' }}>Gold Badge</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
