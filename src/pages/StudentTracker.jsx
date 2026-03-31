import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Activity, Plus, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

const StudentTracker = () => {
  const { t } = useTranslation();
  const [showLogModal, setShowLogModal] = useState(false);

  const students = [
    { id: 1, name: 'Ayesha Khan', grade: 6, gapSubject: 'Maths', gapLevel: 'Grade 4', status: 'at-risk', lastSession: '12 days ago' },
    { id: 2, name: 'Rahul Sharma', grade: 4, gapSubject: 'Reading', gapLevel: 'Grade 3', status: 'improving', lastSession: '2 days ago' },
    { id: 3, name: 'Sunita Reddy', grade: 3, gapSubject: 'Phonics', gapLevel: 'Grade 1', status: 'stable', lastSession: '4 days ago' }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-h2 text-ink mb-1">Student Tracker</h2>
          <p className="text-muted text-sm">Offline-first session logging & AI gap detection</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => setShowLogModal(true)}
        >
          <Plus size={18} /> Log Session
        </button>
      </div>

      <div className="grid gap-4 md:cols-3 mb-8">
        <div className="card glass-card flex flex-col gap-2">
          <div className="text-muted eyebrow">Total Students</div>
          <div className="text-h2">142</div>
          <div className="text-sm text-accent font-medium mt-auto">+12 this month</div>
        </div>
        <div className="card glass-card flex flex-col gap-2" style={{ borderLeft: '4px solid var(--red)' }}>
          <div className="text-muted eyebrow">At-Risk Alerts (AI)</div>
          <div className="text-h2">12</div>
          <div className="text-sm text-red font-medium mt-auto">Missing 10 days or drop scoring</div>
        </div>
        <div className="card glass-card flex flex-col gap-2" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div className="text-muted eyebrow">Avg Gap Closure Velocity</div>
          <div className="text-h2">1.2x</div>
          <div className="text-sm text-accent font-medium mt-auto">Above district median</div>
        </div>
      </div>

      <h3 className="text-h4 mb-4">Your Active Cohort</h3>
      <div className="grid gap-3 cols-1 md:cols-2">
        {students.map(student => (
          <div key={student.id} className="card hover:shadow-md transition-all flex items-start gap-4 cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-accent2 text-accent flex items-center justify-center font-bold text-lg">
              {student.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex justify-between">
                <h4 className="font-semibold">{student.name} <span className="text-muted font-normal text-sm ml-2">Class {student.grade}</span></h4>
                {student.status === 'at-risk' ?
                  <span className="badge badge-red flex items-center gap-1"><AlertTriangle size={12} /> At Risk</span> :
                  <span className="badge badge-green flex items-center gap-1"><CheckCircle2 size={12} /> {student.status}</span>
                }
              </div>
              <div className="mt-2 text-sm text-muted">
                <strong>Gap Detected:</strong> {student.gapSubject} (Functionally {student.gapLevel})
              </div>
              <div className="mt-1 text-xs text-muted font-mono bg-bg2 p-1 rounded inline-block">
                Last session: {student.lastSession}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showLogModal && (
        <div className="fixed inset-0 bg-ink/50 backdrop-blur-sm z-50 flex items-center justify-center overflow-auto" onClick={() => setShowLogModal(false)}>
          <div className="bg-white rounded-lg p-6 max-w-md w-full m-4 shadow-lg animate-slide" onClick={e => e.stopPropagation()}>
            <h3 className="text-h3 border-b pb-2 mb-4">Log Session Offline</h3>
            <p className="text-muted text-sm mb-4">Takes &lt;60s. Auto-syncs when online.</p>

            <div className="form-group">
              <label className="form-label">Student</label>
              <select className="form-input">
                <option>Ayesha Khan (Maths)</option>
                <option>Rahul Sharma (Reading)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Topic Covered</label>
              <input type="text" className="form-input" placeholder="e.g. Basic Fractions" />
            </div>

            <div className="form-group">
              <label className="form-label">Engagement / Comprehension (1-5)</label>
              <input type="range" min="1" max="5" defaultValue="3" className="w-full mt-2" />
              <div className="flex justify-between text-xs text-muted mt-1"><span>Low</span><span>High</span></div>
            </div>

            <div className="form-group">
              <label className="form-label">AI Gap Tags detected from notes</label>
              <textarea className="form-input h-20" placeholder="Type notes... AI will auto-extract tags like 'fraction confusion'"></textarea>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button className="btn btn-outline" onClick={() => setShowLogModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { setShowLogModal(false); alert('Session cached locally for sync!'); }}>Save Session</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentTracker;
