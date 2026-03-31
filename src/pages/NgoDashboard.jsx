import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, CartesianGrid, Legend 
} from 'recharts';
import { Download, TrendingUp, AlertTriangle } from 'lucide-react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const NgoDashboard = () => {
  // Mock Data arrays combining the blueprint narrative for the judges
  const velocityData = [
    { month: 'Jan', vel: 0.4 },
    { month: 'Feb', vel: 0.6 },
    { month: 'Mar', vel: 0.8 },
    { month: 'Apr', vel: 0.9 },
    { month: 'May', vel: 1.2 },
    { month: 'Jun', vel: 1.5 },
  ];

  const gapData = [
    { subject: 'Maths (Subtraction)', gapStart: 60, gapClosed: 42 },
    { subject: 'Reading (Phonics)', gapStart: 85, gapClosed: 60 },
    { subject: 'Science (Observation)', gapStart: 45, gapClosed: 15 },
    { subject: 'Logic (Patterns)', gapStart: 50, gapClosed: 30 },
  ];

  const retentionData = [
    { quarter: 'Q1', industryAvg: 70, vidyasetu: 85 },
    { quarter: 'Q2', industryAvg: 60, vidyasetu: 82 },
    { quarter: 'Q3', industryAvg: 50, vidyasetu: 78 },
    { quarter: 'Q4', industryAvg: 40, vidyasetu: 75 },
    { quarter: 'Q1(Y2)', industryAvg: 30, vidyasetu: 70 },
  ];

  const exportPDF = async () => {
    const input = document.getElementById('csr-report');
    if (!input) return;
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, canvas.height * pdfWidth / canvas.width);
    pdf.save('csr-impact-report.pdf');
  };

  return (
    <div className="animate-fade">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h2 className="text-h2 text-ink mb-1">NGO Command Centre</h2>
          <p className="text-muted text-sm border-l-4 border-blue pl-3 mt-2 font-medium italic">
            "We don't just track students; we track systemic operational efficiency."
          </p>
        </div>
        <button className="btn btn-primary shadow-lg hover:-translate-y-1 transition-transform" onClick={exportPDF}>
          <Download size={16} /> Export Deep CSR Audit
        </button>
      </div>

      <div id="csr-report" className="space-y-6">
        
        {/* Metric Cards Row 1 */}
        <div className="grid md:cols-4 gap-4">
          <div className="card glass-card text-center hover:shadow-md transition-shadow">
            <div className="text-xs text-muted font-mono mb-1 uppercase tracking-wider">Active Beneficiaries</div>
            <div className="text-4xl font-bold font-serif text-ink">1,240</div>
            <div className="text-xs text-accent mt-2 bg-accent2 rounded-full px-2 py-1 inline-block">+14% MoM</div>
          </div>
          <div className="card glass-card text-center hover:shadow-md transition-shadow" style={{ borderBottom: '3px solid var(--accent)' }}>
            <div className="text-xs text-muted font-mono mb-1 uppercase tracking-wider">Avg Gap Closure Velocity</div>
            <div className="text-4xl font-bold font-serif text-accent">1.5x</div>
            <div className="text-xs text-muted mt-2">Grades/Year (vs 0.8x Baseline)</div>
          </div>
          <div className="card glass-card text-center hover:shadow-md transition-shadow">
            <div className="text-xs text-muted font-mono mb-1 uppercase tracking-wider">Active Offline Centers</div>
            <div className="text-4xl font-bold font-serif text-blue">14</div>
            <div className="text-xs text-muted mt-2 tracking-wide font-mono">Synced exactly 2 hrs ago</div>
          </div>
          <div className="card glass-card text-center bg-amber/5 hover:shadow-md transition-shadow border-amber/20" style={{ backgroundColor: 'rgba(183, 112, 13, 0.05)', borderColor: 'rgba(183, 112, 13, 0.2)' }}>
            <div className="text-xs text-amber font-mono mb-1 uppercase tracking-wider font-bold">Volunteer Training Saved</div>
            <div className="text-4xl font-bold font-serif text-amber">₹8.4L</div>
            <div className="text-xs text-muted mt-2">Due to 35% higher retention</div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid md:cols-2 gap-6">
          
          {/* Velocity Line Chart */}
          <div className="card glass-card">
            <h4 className="font-bold mb-1 flex items-center gap-2">
              <TrendingUp size={16} className="text-accent"/> Cohort Learning Velocity 
            </h4>
            <p className="text-xs text-muted mb-6">Aggregate reading level improvement measured per month.</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={velocityData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5}/>
                  <XAxis dataKey="month" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                  <YAxis stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                  <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }} />
                  <Line type="monotone" dataKey="vel" name="Velocity (Grades/Month)" stroke="var(--accent)" strokeWidth={4} activeDot={{ r: 8, fill: 'var(--accent)', stroke: '#fff', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Gap Heatmap Bar Chart */}
          <div className="card glass-card">
            <h4 className="font-bold mb-1 flex items-center gap-2">
              <AlertTriangle size={16} className="text-red"/> Foundational Gap Heatmap
            </h4>
            <p className="text-xs text-muted mb-6">Comparing initial AI-detected gaps vs total gaps completely closed.</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={gapData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.5}/>
                  <XAxis dataKey="subject" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <RechartsTooltip cursor={{fill: 'var(--border)', opacity: 0.3}} contentStyle={{ borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-md)' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }}/>
                  <Bar dataKey="gapStart" name="Total Baseline Gaps" fill="var(--muted)" radius={[4, 4, 0, 0]} opacity={0.3}/>
                  <Bar dataKey="gapClosed" name="Gaps Successfully Closed" fill="var(--blue)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Retention ROI Area Chart (Full Width) */}
          <div className="card glass-card md:col-span-2 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple/10 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="flex justify-between items-end mb-6 relative z-10">
              <div>
                <h4 className="font-bold mb-1 flex items-center gap-2">Volunteer Retention ROI (The "X-Factor" Module)</h4>
                <p className="text-xs text-muted">VidyaSetu's Motivation Engine directly intercepts the 19% industry burnout cliff.</p>
              </div>
              <div className="badge badge-purple">1.8x Increased Lifespan</div>
            </div>
            
            <div className="h-72 w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={retentionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorInd" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--muted)" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="var(--muted)" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVs" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--purple)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="var(--purple)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="quarter" stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                  <YAxis tickFormatter={(val) => `${val}%`} stroke="var(--muted)" fontSize={11} tickLine={false} axisLine={false}/>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" opacity={0.3}/>
                  <RechartsTooltip cursor={{stroke: 'var(--purple)', strokeWidth: 1, strokeDasharray: '4 4', fill: 'transparent'}} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow-lg)' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }}/>
                  
                  <Area type="monotone" dataKey="industryAvg" name="Industry Avg Retention %" stroke="var(--muted)" strokeWidth={2} fillOpacity={1} fill="url(#colorInd)" />
                  <Area type="monotone" dataKey="vidyasetu" name="VidyaSetu NGO Cohort %" stroke="var(--purple)" strokeWidth={3} fillOpacity={1} fill="url(#colorVs)" activeDot={{ r: 6, strokeWidth: 0 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default NgoDashboard;
