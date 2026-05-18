const express = require("express");

const router = express.Router();

router.post("/generate", async (req, res) => {

  try {

    const { category, custom } = req.body;

    const responses = {
      "HealthTech": `
Startup Name: MediSync AI

Tagline:
AI-powered patient monitoring platform.

Problem:
Hospitals struggle with continuous patient tracking.

Solution:
A smart healthcare dashboard that predicts health risks and monitors patient vitals in real-time.

Features:
- AI Health Predictions
- Emergency Alerts
- Doctor Dashboard
- Real-time Reports
- Smart Analytics

Tech Stack:
React, Node.js, MongoDB, Express

Roadmap:
1. Mobile App
2. Wearable Integration
3. AI Diagnostics
4. Hospital ERP Integration
`,

      "AI/ML": `
Startup Name: AtomMind AI

Tagline:
Build smarter innovation with AI.

Problem:
Students and startups struggle to generate impactful ideas.

Solution:
AI-powered platform that generates startup concepts, implementation plans, and growth strategies.

Features:
- AI Startup Generator
- Roadmap Builder
- Smart Recommendations
- Team Collaboration
- Innovation Scoring

Tech Stack:
React, Express, MongoDB, Node.js

Roadmap:
1. Investor Matching
2. AI Pitch Decks
3. Market Analysis
4. Resume Integration
`,
    };

    const idea =
      responses[category] ||
      `
Startup Name: VisionFlow

Tagline:
Smart innovation management platform.

Problem:
Teams struggle to organize goals and innovation workflows.

Solution:
An enterprise AI platform for tracking ideas, approvals, and performance.

Features:
- Goal Tracking
- AI Suggestions
- Approval Workflow
- Analytics Dashboard

Tech Stack:
React, Node.js, MongoDB

Roadmap:
1. AI Reports
2. Team Analytics
3. KPI Tracking
`;

    res.json({
      success: true,
      idea,
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

module.exports = router;