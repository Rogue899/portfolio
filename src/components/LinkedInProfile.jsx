import { useState, useEffect } from 'react';
import './LinkedInProfile.css';

const LinkedInProfile = () => {
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState(null);
  const profileUrl = 'https://www.linkedin.com/in/tarek-roukos-60058a9b';

  useEffect(() => {
    // LinkedIn doesn't have a public API like GitHub
    // Fetch from our backend API which has accurate CV data
    const apiUrl = import.meta.env.PROD 
      ? '/api/linkedin-profile'
      : 'http://localhost:3001/api/linkedin-profile';
    
    fetch(apiUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setProfileData(data);
        setLoading(false);
      })
      .catch(error => {
        if (import.meta.env.DEV) {
          console.error('Error fetching LinkedIn profile:', error);
        }
        // Fallback to accurate LinkedIn data
        setProfileData({
          name: 'Tarek Roukos',
          headline: 'Senior Software Engineer, Full-Stack & AI',
          location: 'Beirut, Lebanon',
          profileUrl: profileUrl,
          summary: 'Senior software engineer with 7+ years building hospitality and commerce products: hotel operations, restaurant reservations, social shopping. Angular, React and TypeScript on the front end; C#, Python and Node on the back end. I mentor developers, work directly with clients, and use AI coding tools (Claude Code, Codex, Gemini) every day to ship faster.',
          experience: [
            {
              title: 'Senior Software Engineer',
              company: 'Growth Technology (Firo)',
              period: 'Dec 2025 - Present',
              location: 'Beirut, Lebanon'
            },
            {
              title: 'Senior Web Developer',
              company: 'Born Interactive',
              period: '2025',
              location: 'Beirut, Lebanon'
            },
            {
              title: 'Software Engineer',
              company: 'SerVme',
              period: '2021 - 2025',
              location: 'Lebanon · Remote'
            },
            {
              title: 'Full-Stack Developer',
              company: 'Lemonade Fashion (now PIPP)',
              period: '2021 (7 months)',
              location: 'Contract'
            },
            {
              title: 'Junior Software Engineer',
              company: 'CME',
              period: '2019 - 2020',
              location: 'Beirut, Lebanon'
            }
          ],
          skills: [
            'Angular', 'React', 'TypeScript', 'JavaScript', 'Micro-frontends',
            'Three.js', 'Tailwind CSS', 'Material UI', 'AngularJS',
            'C# / .NET', 'Python', 'Node.js', 'PHP', 'REST', 'GraphQL', 'WebSockets', 'MQTT',
            'PostgreSQL', 'SQL Server',
            'LLM Integration', 'AI Agents & Orchestration', 'Workflow Pipelines (DAG)', 'Guardrails', 'MCP', 'RAG', 'AI Coding Tools',
            'Docker', 'Kubernetes', 'CI/CD', 'Firebase', 'Stripe', 'Electron', 'Linux',
            'Full Stack Development', 'Android Development', 'Leadership'
          ],
          portfolioUrl: 'https://tarek-roukos-portfolio.vercel.app/'
        });
        setLoading(false);
      });
  }, [profileUrl]);

  if (loading || !profileData) {
    return (
      <div className="linkedin-profile">
        <div className="profile-loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="linkedin-profile">
      <div className="profile-header">
        <div className="profile-avatar">
          <div className="avatar-placeholder">TR</div>
        </div>
        <div className="profile-info">
          <h1 className="profile-name">{profileData.name}</h1>
          <p className="profile-headline">{profileData.headline}</p>
          <p className="profile-location">📍 {profileData.location}</p>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <h2>About</h2>
          <p>{profileData.summary}</p>
          {profileData.portfolioUrl && (
            <p style={{ marginTop: '12px' }}>
              Check out my <a href={profileData.portfolioUrl} target="_blank" rel="noopener noreferrer" className="portfolio-link">portfolio</a> to see my work and projects.
            </p>
          )}
        </div>

        <div className="profile-section">
          <h2>Experience</h2>
          {profileData.experience.map((exp, idx) => (
            <div key={idx} className="experience-item">
              <h3>{exp.title}</h3>
              <p className="company">{exp.company}</p>
              <p className="period">{exp.period} • {exp.location}</p>
            </div>
          ))}
        </div>

        <div className="profile-section">
          <h2>Skills</h2>
          <div className="skills-list">
            {profileData.skills.map((skill, idx) => (
              <span key={idx} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        <div className="profile-footer">
          <a 
            href={profileData.profileUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="view-full-profile"
          >
            View Full Profile on LinkedIn →
          </a>
        </div>
      </div>
    </div>
  );
};

export default LinkedInProfile;

