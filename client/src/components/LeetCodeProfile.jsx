import React from 'react';
import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const LeetCodeProfile = ({ userData }) => {
  const getBarData = () => {
    const obj = { name: 'Solved' };
    userData.stats.forEach(s => { obj[s.name] = s.value; });
    return [obj];
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="results-container"
    >
      <Tilt tiltReverse={true} tiltMaxAngleX={5} tiltMaxAngleY={5} scale={1.02} transitionSpeed={2000}>
        <div className="user-profile-card">
          {userData.avatar && (
            <img src={userData.avatar} alt="User Avatar" className="user-avatar" />
          )}
          <div className="user-info">
            <h2>{userData.name}</h2>
            <p className="username-text">@{userData.username}</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--primary)', textTransform: 'uppercase', marginTop: '0.25rem', letterSpacing: '0.05em' }}>
              LeetCode
            </p>
          </div>
          <div className="reputation-badge">
            <span className="reputation-icon">🔥</span>
            <div className="reputation-details">
              <p>Reputation</p>
              <strong>{userData.reputation}</strong>
            </div>
          </div>
        </div>
      </Tilt>

      <div className="difficulty-cards" style={{ gridTemplateColumns: `repeat(${userData.stats.length > 3 ? '4' : '3'}, 1fr)` }}>
        {userData.stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Tilt tiltMaxAngleX={15} tiltMaxAngleY={15} scale={1.05}>
              <div className="diff-card" style={{ borderColor: `${stat.color}40` }}>
                <h3 className="diff-title" style={{ color: stat.color }}>{stat.name}</h3>
                <div className="diff-stats">
                  <span className="diff-solved">{stat.value}</span>
                  {stat.total && <span className="diff-total">/ {stat.total}</span>}
                </div>
                {stat.total && (
                  <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-input)', borderRadius: '4px', marginTop: '1rem', overflow: 'hidden' }}>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((stat.value / stat.total) * 100, 100)}%` }}
                      transition={{ duration: 1.5, delay: 0.2 + (i * 0.1), ease: 'easeOut' }}
                      style={{ height: '100%', backgroundColor: stat.color, borderRadius: '4px', boxShadow: `0 0 10px ${stat.color}80` }}
                    />
                  </div>
                )}
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>

      <div className="charts-grid">
        <Tilt tiltMaxAngleX={2} tiltMaxAngleY={2}>
          <div className="chart-card">
            <h3 className="chart-title">Difficulty Distribution</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={userData.stats} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={5} dataKey="value" stroke="none">
                    {userData.stats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }} itemStyle={{ color: '#fff' }} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Tilt>

        <Tilt tiltMaxAngleX={2} tiltMaxAngleY={2}>
          <div className="chart-card">
            <h3 className="chart-title">Solved Statistics</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={getBarData()} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip cursor={{fill: '#1a1a1a'}} contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }} />
                  <Legend iconType="circle" />
                  {userData.stats.map((stat) => (
                    <Bar key={stat.name} dataKey={stat.name} fill={stat.color} radius={[4, 4, 0, 0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Tilt>
      </div>
    </motion.div>
  );
};

export default LeetCodeProfile;
