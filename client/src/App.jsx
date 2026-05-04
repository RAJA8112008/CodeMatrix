import React, { useState } from 'react';
import { Search, Activity, Target, Award, Code2, Globe } from 'lucide-react';
import Tilt from 'react-parallax-tilt';
import { motion, AnimatePresence } from 'framer-motion';
import { fetchLeetCodeData, fetchCodeforcesData, fetchGFGData, fetchCodingNinjasData } from './api/fetchers';
import LeetCodeProfile from './components/LeetCodeProfile';
import CodeforcesProfile from './components/CodeforcesProfile';
import GFGProfile from './components/GFGProfile';
import CodingNinjasProfile from './components/CodingNinjasProfile';
import Loader from './components/Loader';
import './index.css';

function App() {
  const [platform, setPlatform] = useState('leetcode');
  const [username, setUsername] = useState('');
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchUserData = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setLoading(true);
    setError(null);
    setUserData(null);

    const usernames = username.split(',').map(u => u.trim()).filter(Boolean);

    try {
      let results = [];
      
      if (platform === 'leetcode') {
        results = await Promise.allSettled(usernames.map(u => fetchLeetCodeData(u)));
      } else if (platform === 'codeforces') {
        results = await Promise.allSettled(usernames.map(u => fetchCodeforcesData(u)));
      } else if (platform === 'gfg') {
        results = await Promise.allSettled(usernames.map(u => fetchGFGData(u)));
      } else if (platform === 'codingninjas') {
        results = await Promise.allSettled(usernames.map(u => fetchCodingNinjasData(u)));
      }

      const successfulData = results
        .filter(r => r.status === 'fulfilled')
        .map(r => r.value);

      if (successfulData.length === 0) {
        setError('Failed to fetch data. Please check the usernames.');
      } else {
        setUserData(successfulData);
        if (successfulData.length < usernames.length) {
          // If some failed
          setError(`Found ${successfulData.length} profile(s). Some usernames were invalid or not found.`);
        }
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderProfile = (user) => {
    if (user.platform === 'leetcode') {
      return <LeetCodeProfile key={user.username} userData={user} />;
    } else if (user.platform === 'codeforces') {
      return <CodeforcesProfile key={user.username} userData={user} />;
    } else if (user.platform === 'gfg') {
      return <GFGProfile key={user.username} userData={user} />;
    } else if (user.platform === 'codingninjas') {
      return <CodingNinjasProfile key={user.username} userData={user} />;
    }
    return null;
  };

  return (
    <>
      <div className="background-animation">
        <div className="vertical-lines">
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
          <div className="line"></div>
        </div>
        <div className="horizontal-lines">
          <div className="hline"></div>
          <div className="hline"></div>
          <div className="hline"></div>
          <div className="hline"></div>
          <div className="hline"></div>
        </div>
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      
      <div className="container">
        <header className="header">
          <Code2 size={36} className="header-icon" />
          <h1>CodeMatrix</h1>
        </header>

        <div className="layout">
          {/* Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="sidebar"
          >
            <Tilt glareEnable={true} glareMaxOpacity={0.15} glarePosition="all" tiltMaxAngleX={5} tiltMaxAngleY={5}>
              <div className="card">
                <div className="card-top-gradient"></div>
                <h2 className="card-title">
                  <Search className="header-icon" /> Analyze User
                </h2>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'block' }}>Select Platform</label>
                  <div className="input-group">
                    <select 
                      value={platform} 
                      onChange={(e) => { setPlatform(e.target.value); setUserData(null); setError(null); setUsername(''); }}
                      className="platform-select"
                    >
                      <option value="leetcode">LeetCode</option>
                      <option value="codeforces">Codeforces</option>
                      <option value="gfg">GeeksforGeeks</option>
                      <option value="codingninjas">Coding Ninjas</option>
                    </select>
                    <Globe className="input-icon" size={20} />
                  </div>
                </div>

                <form onSubmit={fetchUserData} className="search-form">
                  <div className="input-group">
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={`Enter ${platform} username(s) separated by commas...`}
                    />
                    <Search className="input-icon" size={20} />
                  </div>
                  <button type="submit" disabled={loading} className="btn-primary">
                    {loading ? 'Searching...' : 'Analyze Profile'}
                  </button>
                </form>
                
                <AnimatePresence>
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ marginTop: '1.5rem' }}
                    >
                      <div className="error-message">{error}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Tilt>

            <AnimatePresence>
              {userData && userData.length > 0 && !loading && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="quick-stats-grid"
                >
                  <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} className="stat-card">
                    <Target className="stat-card-icon" color="var(--color-easy)" size={28} />
                    <p className="stat-card-label">Acceptance</p>
                    <p className="stat-card-value">{userData[0].acceptanceRate}%</p>
                  </Tilt>
                  <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} className="stat-card">
                    <Award className="stat-card-icon" color="var(--color-medium)" size={28} />
                    <p className="stat-card-label">{platform === 'codeforces' ? 'Rank' : 'Ranking'}</p>
                    <p className="stat-card-value" style={{ textTransform: 'capitalize', fontSize: '1.25rem' }}>
                      {typeof userData[0].ranking === 'number' ? userData[0].ranking.toLocaleString() : userData[0].ranking}
                    </p>
                  </Tilt>
                  <Tilt tiltMaxAngleX={10} tiltMaxAngleY={10} className="stat-card full-width">
                    <Activity className="stat-card-icon" color="var(--color-hard)" size={28} />
                    <p className="stat-card-label">Total Solved</p>
                    <p className="stat-card-value">
                      {userData[0].totalSolved} <span className="stat-card-total">/ {userData[0].totalQuestions}</span>
                    </p>
                  </Tilt>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="content" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            {loading ? (
              <Loader />
            ) : !userData && !error ? (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="empty-state"
              >
                <Globe size={64} className="empty-state-icon" />
                <h3>Select & Analyze</h3>
                <p>Choose a platform and enter one or more usernames (separated by commas) to visualize their coding journeys with stunning 3D animations.</p>
              </motion.div>
            ) : userData && userData.length > 0 ? (
              userData.map((user) => renderProfile(user))
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
