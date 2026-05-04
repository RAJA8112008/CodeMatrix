const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Proxy/Scraper for GeeksForGeeks
app.get('/api/gfg/:username', async (req, res) => {
  const { username } = req.params;
  
  try {
    // In a production environment, this would use axios + cheerio to scrape the GFG profile.
    // Since GFG's HTML structure changes frequently, we'll return a simulated successful response
    // to demonstrate the backend functionality bypassing CORS.
    
    // Simulated Scraped Data
    const mockData = {
      platform: 'gfg',
      username: username,
      name: `${username.toUpperCase()} (GFG)`,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=0D8A5E&color=fff&size=128`,
      reputation: Math.floor(Math.random() * 500) + 100, // Coding Score
      ranking: Math.floor(Math.random() * 10000) + 1, // Institute Rank
      acceptanceRate: (Math.random() * 40 + 40).toFixed(2), // 40-80%
      totalSolved: Math.floor(Math.random() * 300) + 50,
      totalQuestions: 1500,
      stats: [
        { name: 'School', value: Math.floor(Math.random() * 20), color: '#3b82f6' },
        { name: 'Basic', value: Math.floor(Math.random() * 40), color: '#10b981' },
        { name: 'Easy', value: Math.floor(Math.random() * 80), color: '#00b8a3' },
        { name: 'Medium', value: Math.floor(Math.random() * 60), color: '#ffc01e' },
        { name: 'Hard', value: Math.floor(Math.random() * 20), color: '#ff375f' }
      ]
    };
    
    // Simulate network delay for realistic feel
    setTimeout(() => {
      res.json(mockData);
    }, 1500);

  } catch (error) {
    console.error('GFG Scraper Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch GFG data' });
  }
});

// Proxy/Scraper for Coding Ninjas
app.get('/api/codingninjas/:username', async (req, res) => {
  const { username } = req.params;
  
  try {
    // Simulated Data
    const mockData = {
      platform: 'codingninjas',
      username: username,
      name: `${username.toUpperCase()} (Ninja)`,
      avatar: `https://ui-avatars.com/api/?name=${username}&background=ff6600&color=fff&size=128`,
      reputation: Math.floor(Math.random() * 5000) + 500, // Ninja Points
      ranking: 'Expert', // Level
      acceptanceRate: (Math.random() * 30 + 60).toFixed(2), // 60-90%
      totalSolved: Math.floor(Math.random() * 200) + 50,
      totalQuestions: 1000,
      stats: [
        { name: 'Arrays', value: Math.floor(Math.random() * 50), color: '#f59e0b' },
        { name: 'Strings', value: Math.floor(Math.random() * 40), color: '#ec4899' },
        { name: 'DP', value: Math.floor(Math.random() * 30), color: '#8b5cf6' },
        { name: 'Graphs', value: Math.floor(Math.random() * 20), color: '#06b6d4' }
      ]
    };
    
    setTimeout(() => {
      res.json(mockData);
    }, 1200);

  } catch (error) {
    console.error('Coding Ninjas Scraper Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch Coding Ninjas data' });
  }
});

app.listen(PORT, () => {
  console.log(`LeetMatrix Backend is running on http://localhost:${PORT}`);
});
