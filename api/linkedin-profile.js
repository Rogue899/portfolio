// Vercel serverless function to fetch LinkedIn profile data
// Note: LinkedIn doesn't have a public API, so this would need to use
// LinkedIn's official API with OAuth, or scrape (which violates ToS)
// For now, we'll return structured data that matches the CV

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    // LinkedIn doesn't provide a public API for profile data
    // This would require LinkedIn API with OAuth authentication
    // For now, return structured data that matches the CV
    
    const profileData = {
      name: 'Tarek Roukos',
      headline: 'Senior Software Engineer · Full-Stack & AI',
      location: 'Beirut, Lebanon (open to relocation anywhere, or remote)',
      profileUrl: 'https://www.linkedin.com/in/tarek-roukos-60058a9b',
      portfolioUrl: 'https://tarek-roukos-portfolio.vercel.app',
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
          period: 'Apr 2025 - 2025',
          location: 'Beirut, Lebanon'
        },
        {
          title: 'Software Engineer',
          company: 'serVme',
          period: 'May 2021 - Jan 2025',
          location: 'Lebanon · Remote'
        },
        {
          title: 'Full-Stack Developer',
          company: 'Lemonade Fashion (now PIPP)',
          period: 'Mar 2021 - Sep 2021 · 7 mos',
          location: 'Contract'
        },
        {
          title: 'Junior Software Engineer',
          company: 'CME Offshore sal',
          period: 'Dec 2019 - Dec 2020',
          location: 'Lebanon'
        }
      ],
      skills: ['TypeScript', 'Angular', 'React', 'JavaScript', 'Node.js', 'C# / .NET', 'Python', 'AI agents', 'Claude Code', 'RAG', 'Leadership', 'Android Development', 'AngularJS', 'Full Stack Development']
    };

    return res.status(200).json(profileData);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

