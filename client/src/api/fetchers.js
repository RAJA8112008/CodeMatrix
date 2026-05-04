const API_URL = 'https://alfa-leetcode-api.onrender.com/';
const CF_API_URL = 'https://codeforces.com/api/';

export const fetchLeetCodeData = async (username) => {
  const [profileRes, solvedRes] = await Promise.all([
    fetch(`${API_URL}${username}`),
    fetch(`${API_URL}${username}/solved`)
  ]);

  if (!profileRes.ok || !solvedRes.ok) throw new Error('User not found or API error');

  const profileData = await profileRes.json();
  const solvedData = await solvedRes.json();

  if (profileData.errors || solvedData.errors) {
    throw new Error('User not found');
  }

  let acceptanceRate = 0;
  const allAc = solvedData.acSubmissionNum?.find(s => s.difficulty === 'All');
  const allTotal = solvedData.totalSubmissionNum?.find(s => s.difficulty === 'All');
  if (allAc && allTotal && allTotal.submissions > 0) {
    acceptanceRate = ((allAc.submissions / allTotal.submissions) * 100).toFixed(2);
  }

  return {
    platform: 'leetcode',
    username: profileData.username || username,
    name: profileData.name || profileData.username || username,
    avatar: profileData.avatar,
    reputation: profileData.reputation || 0,
    ranking: profileData.ranking || 0,
    acceptanceRate: acceptanceRate,
    totalSolved: solvedData.solvedProblem || 0,
    totalQuestions: 3100,
    stats: [
      { name: 'Easy', value: solvedData.easySolved || 0, total: 785, color: '#00b8a3' },
      { name: 'Medium', value: solvedData.mediumSolved || 0, total: 1629, color: '#ffc01e' },
      { name: 'Hard', value: solvedData.hardSolved || 0, total: 686, color: '#ff375f' }
    ]
  };
};

export const fetchCodeforcesData = async (username) => {
  const [infoRes, statusRes] = await Promise.all([
    fetch(`${CF_API_URL}user.info?handles=${username}`),
    fetch(`${CF_API_URL}user.status?handle=${username}`)
  ]);

  const infoData = await infoRes.json();
  const statusData = await statusRes.json();

  if (infoData.status !== 'OK') {
    throw new Error('User not found');
  }

  const user = infoData.result[0];
  
  const solvedSet = new Set();
  const solvedByRating = { '<1200': 0, '1200-1500': 0, '1600-1900': 0, '>1900': 0 };
  let totalAc = 0;

  if (statusData.status === 'OK') {
    statusData.result.forEach(sub => {
      if (sub.verdict === 'OK') {
        totalAc++;
        const probKey = `${sub.problem.contestId}-${sub.problem.index}`;
        if (!solvedSet.has(probKey)) {
          solvedSet.add(probKey);
          const rating = sub.problem.rating;
          if (!rating) return;
          if (rating < 1200) solvedByRating['<1200']++;
          else if (rating <= 1500) solvedByRating['1200-1500']++;
          else if (rating <= 1900) solvedByRating['1600-1900']++;
          else solvedByRating['>1900']++;
        }
      }
    });
  }

  const acceptanceRate = statusData.result.length ? ((totalAc / statusData.result.length) * 100).toFixed(2) : 0;

  return {
    platform: 'codeforces',
    username: user.handle,
    name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.handle,
    avatar: user.titlePhoto,
    reputation: user.rating || 0,
    ranking: user.rank || 'Unrated',
    acceptanceRate: acceptanceRate,
    totalSolved: solvedSet.size,
    totalQuestions: 'Many',
    stats: [
      { name: '<1200', value: solvedByRating['<1200'], color: '#a0a0a0' },
      { name: '1200-1500', value: solvedByRating['1200-1500'], color: '#03a89e' },
      { name: '1600-1900', value: solvedByRating['1600-1900'], color: '#aa00aa' },
      { name: '>1900', value: solvedByRating['>1900'], color: '#ff8c00' }
    ]
  };
};

export const fetchGFGData = async (username) => {
  const res = await fetch(`http://localhost:5000/api/gfg/${username}`);
  if (!res.ok) throw new Error('User not found or Backend error');
  return await res.json();
};

export const fetchCodingNinjasData = async (username) => {
  const res = await fetch(`http://localhost:5000/api/codingninjas/${username}`);
  if (!res.ok) throw new Error('User not found or Backend error');
  return await res.json();
};
