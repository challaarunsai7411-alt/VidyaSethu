import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, Star, Clock, BrainCircuit, Check } from 'lucide-react';

const MentorMatch = () => {
  const { t } = useTranslation();
  const [selectedStudent, setSelectedStudent] = useState('ayesha');
  const [assigned, setAssigned] = useState(false);

  return (
    <div className="animate-fade">
      <div className="mb-8">
        <h2 className="text-h2 text-ink mb-1">Intelligent Match Engine</h2>
        <p className="text-muted text-sm">Collaborative filtering pairing students with the mentor most likely to close their specific gaps.</p>
      </div>

      <div className="card glass-card mb-8">
        <h3 className="text-h4 mb-4">Needs Assignment: Ayesha Khan (Class 6)</h3>
        <div className="flex gap-2 flex-wrap mb-4">
          <span className="badge badge-amber">Gap: Subtraction</span>
          <span className="badge badge-purple">Pace: Slow</span>
          <span className="badge badge-blue">Language: Telugu / English</span>
        </div>
        <p className="text-sm text-muted">
          AI Analysis: This student matches the profile of past students who improved most when paired with mentors comfortable with Foundational Numeracy and high patience ratings.
        </p>
      </div>

      <h3 className="text-h4 mb-4 flex items-center gap-2">
        <BrainCircuit size={18} className="text-accent" /> Recommended Mentors
      </h3>

      <div className="grid gap-4 cols-1">
        {/* Mentor 1 - High Match */}
        <div className="card flex flex-col md:flex-row gap-4 items-center relative overflow-hidden">
          <div className="absolute top-0 bottom-0 left-0 w-1 bg-accent"></div>

          <div className="flex-1 w-full">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-bold text-lg">Priya Desai</h4>
                <div className="text-sm text-muted">B.Ed Student · 42 sessions completed</div>
              </div>
              <div className="text-right">
                <div className="text-h3 text-accent font-mono mb-1">85% Fit</div>
                <div className="badge badge-green">Top Recommendation</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-xs font-mono">
              <div className="bg-bg2 p-2 rounded">
                <div className="text-muted">Subject Overlap</div>
                <div className="font-bold">9/10</div>
              </div>
              <div className="bg-bg2 p-2 rounded">
                <div className="text-muted">Availability</div>
                <div className="font-bold">8/10</div>
              </div>
              <div className="bg-bg2 p-2 rounded">
                <div className="text-muted">Outcome Rate</div>
                <div className="font-bold">7/10</div>
              </div>
              <div className="bg-bg2 p-2 rounded">
                <div className="text-muted">Pace Matching</div>
                <div className="font-bold">10/10</div>
              </div>
            </div>
          </div>

          <div className="md:ml-4 flex-shrink-0 w-full md:w-auto">
            <button
              className={`btn w-full ${assigned ? 'btn-outline border-accent text-accent' : 'btn-primary'}`}
              onClick={() => setAssigned(true)}
              disabled={assigned}
            >
              {assigned ? <><Check size={16} /> Assigned</> : '1-Click Assign'}
            </button>
          </div>
        </div>

        {/* Mentor 2 - Low Match */}
        <div className="card hover:shadow-sm opacity-60 flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 w-full">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-lg">Karan Singh</h4>
                <div className="text-sm text-muted">Software Engineer · 12 sessions completed</div>
              </div>
              <div className="text-right">
                <div className="text-h4 text-amber font-mono mb-1">38% Fit</div>
                <div className="badge badge-red">Low Match</div>
              </div>
            </div>
            <div className="mt-2 text-xs text-muted">Mismatch: High pace mentor. History of mismatch with slow learners. No Telugu.</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorMatch;
