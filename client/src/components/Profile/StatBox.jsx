// components/Profile/StatBox.jsx
import React from 'react';

const StatBox = ({ icon: Icon, label, value, colorClass = "text-white" }) => {
  return (
    <div className="glass-card p-4 rounded-2xl border border-white/10 bg-white/5 flex items-center gap-4 transition-transform hover:scale-105">
      <div className={`p-3 rounded-xl bg-white/10 ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">{label}</p>
        <h4 className={`text-2xl font-bold font-mono ${colorClass}`}>{value}</h4>
      </div>
    </div>
  );
};

export default StatBox;