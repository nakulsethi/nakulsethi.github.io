// content.js — everything the site shows for About, Coursework, Clubs and Projects.
// The easy way to change it is the editor page (edit.html), which rewrites this file for you.
window.SITE = {
  "about": "Hello, and welcome to my site! I'm a student at Horace Mann School in New York, class of 2028, and this is where I keep the things I build. At school I'm co-captain of FRC Team 5806, our FIRST Robotics team, co-lead the Engineering Research Club, and co-founded the Horace Mann Broadcasting Network. When I'm not building, you'll find me into photography, running, lacrosse, cello and cooking, or working on the projects outlined below!",
  "coursework": [
    {
      "name": "Engineering Seminar",
      "detail": "Horace Mann CMPE 436",
      "note": "Grade 11 · in progress, 2026–27.",
      "link": ""
    },
    {
      "name": "Mechanical Engineering & Automation",
      "detail": "Horace Mann CMPE 326",
      "note": "Grade 10 · 2025–26.",
      "link": ""
    },
    {
      "name": "Introduction to Engineering",
      "detail": "Horace Mann CMPE 215",
      "note": "Grade 9 · 2024–25.",
      "link": ""
    },
    {
      "name": "AP Statistics",
      "detail": "AP exam",
      "note": "Scored a 5.",
      "link": ""
    },
    {
      "name": "AP Computer Science A",
      "detail": "AP exam",
      "note": "Studying for it now.",
      "link": ""
    },
    {
      "name": "Physics",
      "detail": "Horace Mann SCI 311",
      "note": "Grade 11 · in progress, 2026–27.",
      "link": ""
    },
    {
      "name": "Precalculus with Theory",
      "detail": "Horace Mann MATH 410",
      "note": "Grade 11 · in progress, 2026–27.",
      "link": ""
    },
    {
      "name": "Chemistry",
      "detail": "Horace Mann SCI 220",
      "note": "Grade 10 · 2025–26.",
      "link": ""
    },
    {
      "name": "Algebra 2 & Trigonometry",
      "detail": "Horace Mann MATH 221",
      "note": "Grade 10 · 2025–26.",
      "link": ""
    },
    {
      "name": "Biology",
      "detail": "Horace Mann SCI 210",
      "note": "Grade 9 · 2024–25.",
      "link": ""
    },
    {
      "name": "Geometry",
      "detail": "Horace Mann MATH 211",
      "note": "Grade 9 · 2024–25.",
      "link": ""
    },
    {
      "name": "Filmmaking 2: Field & Studio Production",
      "detail": "Horace Mann ARTV 255",
      "note": "Grade 10 · 2025–26.",
      "link": ""
    },
    {
      "name": "Filmmaking 1: Art of Visual Storytelling",
      "detail": "Horace Mann ARTV 215",
      "note": "Grade 9 · 2024–25.",
      "link": ""
    },
    {
      "name": "Film History 1: From Talkies to TikToks",
      "detail": "Horace Mann ARTV 226",
      "note": "Grade 11 · in progress, 2026–27.",
      "link": ""
    },
    {
      "name": "Public Speech & Communication",
      "detail": "Horace Mann ARTD 235",
      "note": "Grade 11 · in progress, 2026–27.",
      "link": ""
    }
  ],
  "clubs": [
    {
      "name": "FRC Team 5806",
      "detail": "Co-Captain",
      "note": "Horace Mann's FIRST Robotics Competition team.",
      "link": "https://www.thebluealliance.com/team/5806"
    },
    {
      "name": "Engineering Research Club",
      "detail": "Co-Leader",
      "note": "",
      "link": ""
    },
    {
      "name": "HM Broadcasting Network",
      "detail": "Co-Founder",
      "note": "",
      "link": ""
    }
  ],
  "projects": [
    {
      "id": "frc-2026-robot",
      "title": "FRC 2026 competition robot",
      "role": "Design, Build & Test Lead → Co-Captain",
      "year": "2026",
      "summary": "Mechanism design in Fusion 360, fabrication on the waterjet and 2-axis mill, and iteration through a full FIRST Robotics build season.",
      "tags": "Fusion 360, Waterjet, CNC mill, Mechanism design, FRC",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "## Problem\n\nFIRST Robotics gives a 35-person team roughly six weeks to take a brand-new game from kickoff to a competition-ready robot. Every mechanism has to be designed, cut, assembled and tested against a deadline that does not move, by people whose experience ranges from first-season freshmen to graduating seniors.\n\n## Approach\n\nAs Design, Build & Test Lead I owned robot mechanisms end to end: CAD in Autodesk Fusion 360, manufacturing drawings, cutting plate on the waterjet, machining on the 2-axis mill, and assembly. Each mechanism went through prototype → test → revision loops instead of a single big build, so problems showed up on a bench, not on the field.\n\nAs Co-Captain this season I coordinate the design, fabrication and programming subteams: build schedules, task assignment, mentoring newer members on CAD and safe shop practice, and keeping mentors and students talking to each other.\n\n## Result\n\nA competition robot shipped on time, and a team with more people who can CAD, cut and assemble than it had the season before. Recognized as an FRC Leadership Award semifinalist.",
      "reminder": "Name the specific mechanisms you designed (intake? arm? climber?), one number that mattered (cycle time, weight, mass saved), and one thing that broke and how you fixed it."
    },
    {
      "id": "5806-scouting-app",
      "title": "5806 Scouting",
      "role": "Developer",
      "year": "2026",
      "summary": "Match-scouting web app for FRC Team 5806 — collect match data from the stands, then rank teams for alliance selection.",
      "tags": "TypeScript, Next.js, React, FRC",
      "featured": true,
      "source": "https://github.com/nakulsethi/5806scout",
      "live": "",
      "cover": "",
      "body": "## Problem\n\nAt a competition, alliance selection depends on what you know about every other robot in the building. Paper scouting sheets get lost, and spreadsheets built on the day are slow to fill and slower to trust.\n\n## Approach\n\nA phone-first web app for the people in the stands: one screen per match, big buttons, works with bad venue Wi-Fi. Data lands in one place so the strategy lead can sort and compare teams on the numbers that matter for this year's game.\n\n## Result\n\nOpen source on GitHub. Used by Team 5806 during the 2026 season.",
      "reminder": "What metrics does it track, how is data synced (offline queue?), and what did it change at an actual event?"
    },
    {
      "id": "frc-teamboard",
      "title": "FRC Teamboard",
      "role": "Developer",
      "year": "2026",
      "summary": "Team-operations dashboard for a 35-person robotics team — task boards, pit maps and live match queueing in one place.",
      "tags": "Next.js, Prisma, Postgres, NextAuth, Docker",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "## Problem\n\nRunning a build season means dozens of small tasks across subteams, a pit to set up at every event, and a match schedule that changes under you. That information lived in group chats and whiteboards.\n\n## Approach\n\nA full-stack app with authenticated team accounts: drag-and-drop task boards per subteam, a pit map with the robot's location at each event, and live match queueing pulled from the FRC Nexus API so the drive team always knows how long until they're on. Postgres via Prisma, Dockerized for local development, continuous deployment on Vercel.\n\n## Result\n\nPrivate repository (team data). Ask me for a walkthrough.",
      "reminder": "A screenshot of the task board, and how the team actually used it at an event."
    },
    {
      "id": "planner",
      "title": "Planner",
      "role": "Solo",
      "year": "2026",
      "summary": "A personal school planner web app for assignments, deadlines and class schedules.",
      "tags": "TypeScript, Next.js",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "A planner built for how I actually track school work: classes, assignments and due dates in one view, deployed on Vercel.",
      "reminder": "A screenshot and the one feature you use every day."
    },
    {
      "id": "usaco",
      "title": "USACO solutions",
      "role": "Solo",
      "year": "2025",
      "summary": "Algorithmic problem solutions for the USA Computing Olympiad, written in Java.",
      "tags": "Java, Algorithms, Competitive programming",
      "featured": false,
      "source": "https://github.com/nakulsethi/USACO-problems",
      "live": "",
      "cover": "",
      "body": "A running collection of solved USACO problems with the reasoning behind each approach: greedy versus search, when a prefix sum is enough, when it isn't.",
      "reminder": "Current division, favourite problem and why."
    },
    {
      "id": "python-games",
      "title": "Python games",
      "role": "Solo",
      "year": "2024",
      "summary": "Tic-Tac-Toe with an unbeatable AI, an interactive Conway's Game of Life, and Hangman — the first programs I finished.",
      "tags": "Python, Game AI, Simulation",
      "featured": false,
      "source": "https://github.com/nakulsethi/Python",
      "live": "",
      "cover": "",
      "body": "Three small, complete programs: a Tic-Tac-Toe opponent that searches the game tree so it never loses, a Game of Life you can draw into while it runs, and a Hangman that was mostly an excuse to get input handling right.",
      "reminder": ""
    }
  ]
};
