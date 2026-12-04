// content.js — everything the site shows for About, Coursework, Clubs and Projects.
// The easy way to change it is the editor page (edit.html), which rewrites this file for you.
window.SITE = {
  "about": "Hello, and welcome to my site! I'm a student at Horace Mann School in New York, class of 2028, and this is where I keep the things I build. At school, I'm co-captain of FRC Team 5806, our FIRST Robotics team, co-lead the Engineering Research Club, and co-founded the Horace Mann Broadcasting Network. When I'm not building, you'll find me taking photos, running in Central Park, or trying out a new recipe.",
  "coursework": [
    {
      "name": "Engineering Seminar",
      "detail": "Horace Mann CMPE 436",
      "note": "Grade 11",
      "link": ""
    },
    {
      "name": "Mechanical Engineering & Automation",
      "detail": "Horace Mann CMPE 326",
      "note": "Received an A+ for mastery of the material",
      "link": ""
    },
    {
      "name": "Physics",
      "detail": "Horace Mann SCI 311",
      "note": "Grade 11",
      "link": ""
    },
    {
      "name": "AP Statistics",
      "detail": "AP exam",
      "note": "Scored a 5",
      "link": ""
    },
    {
      "name": "Precalculus with Theory",
      "detail": "Horace Mann MATH 410",
      "note": "Grade 11",
      "link": ""
    },
    {
      "name": "AP Computer Science A",
      "detail": "AP exam",
      "note": "Self-studying for the exam",
      "link": ""
    },
    {
      "name": "Introduction to Engineering",
      "detail": "Horace Mann CMPE 215",
      "note": "Grade 9 · 2024–25",
      "link": ""
    },
    {
      "name": "Chemistry",
      "detail": "Horace Mann SCI 220",
      "note": "Grade 10 · 2025–26",
      "link": ""
    },
    {
      "name": "Algebra 2 & Trigonometry",
      "detail": "Horace Mann MATH 221",
      "note": "Grade 10 · 2025–26",
      "link": ""
    },
    {
      "name": "Geometry",
      "detail": "Horace Mann MATH 211",
      "note": "Grade 9 · 2024–25",
      "link": ""
    }
  ],
  "clubs": [
    {
      "name": "FRC Team 5806",
      "detail": "Co-Captain",
      "note": "Horace Mann's FIRST Robotics Competition team (5806)",
      "link": ""
    },
    {
      "name": "Engineering Research Club",
      "detail": "Co-Leader",
      "note": "Connect students with research opportunities and resources, building a community for hands-on engineering inquiry",
      "link": ""
    },
    {
      "name": "HM Broadcasting Network",
      "detail": "Co-Founder",
      "note": "Create videos biweekly with a group of 10 other students to share with the school community",
      "link": ""
    },
    {
      "name": "Portfolio Management Club",
      "detail": "Member",
      "note": "Meet biweekly to manage a portfolio and discuss investment moves",
      "link": ""
    }
  ],
  "projects": [
    {
      "id": "smart-city-park-and-ride-garage",
      "title": "Smart City Park-and-Ride Garage",
      "role": "CAD design and research (with Ethan)",
      "year": "2026",
      "summary": "A park-and-ride garage at the Bayonne, NJ train station, designed to cut traffic and pollution by keeping commuter cars out of New York City.",
      "tags": "CAD, 3D printing, Simulation, Urban design",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "For Engineering Seminar's Smart City project, each group took on a real New York City problem for a mayoral candidate. My partner Ethan and I worked in the Accessibility and Mobility group and focused on traffic and on pollution, especially in the South Bronx.\n\n## The idea\nWe expanded the park-and-ride model used in other cities: drivers park outside the city and take the train in, while a permit system limits private cars coming into Manhattan. As part of our research, I studied how Stockholm restricted cars in its city center.\n\n## The design\nI modeled a garage next to the Bayonne, NJ train station with 6 floors underground and 7 above ground. The ground floor connects directly to the station so drivers can park and ride NJ Transit into the city, with parking starting at $10 a day.\n\n- Measured the site from satellite imagery and laid out the street cut-through\n- Modeled the pillars, ramps, elevator and stair wells, entrance and top level\n- Modeled the train station, checking the stairs against commercial building standards\n\n## Building and testing\nI 3D printed the garage and set up a structural simulation, defining the constraints and materials to test the design.",
      "reminder": ""
    },
    {
      "id": "automated-ski-lift",
      "title": "Automated Ski Lift",
      "role": "CAD, build and wiring (with Riyyan)",
      "year": "2026",
      "summary": "A motorized model ski lift that senses skiers at the bottom and slows down so they can get on.",
      "tags": "Raspberry Pi Pico, MicroPython, Fusion 360, 3D printing",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "For our final project in Mechanical Engineering & Automation, my partner Riyyan and I built a working model of a ski lift.\n\n## How it works\nThe chairs hang from a single string that loops around two bases on a pulley system, so the lift runs in a full circle up the mountain and back down. An ultrasonic distance sensor at the bottom watches for skiers. When someone comes within 15 cm, the code slows both DC motors to 20% speed so they can get on, then brings the lift back up to speed. The lift can also be controlled manually.\n\n## Build\nA Raspberry Pi Pico reads the sensor and drives the motors. We modeled the parts in Fusion 360, then 3D printed and cut them, built the towers and wired the motor drivers. I led most of the CAD, build and wiring work.",
      "reminder": ""
    },
    {
      "id": "underwater-rov",
      "title": "Underwater ROV",
      "role": "Team member — design and build",
      "year": "2025",
      "summary": "A remotely operated underwater vehicle with hook attachments and a net, built to steer through hoops and pick up objects.",
      "tags": "ROV, Buoyancy, CAD, Team project",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "In Introduction to Engineering, my team designed and built a remotely operated underwater vehicle (ROV) to drive through an underwater course and collect objects.\n\n## Design\nWe chose a V-wing frame over a utility frame because it keeps the center of mass balanced and is more agile through the hoops. For attachments, we added two hooks to grab objects and a net to carry a loofah.\n\n## The hardest part: buoyancy\nThe ROV needs just enough flotation to cancel out its weight, placed so it doesn't drive at an angle. Adding the attachments shifted our center of gravity and made the ROV nosedive, so we had to work out exactly where to place the pool noodles to keep it level.\n\n## Testing and what I'd change\nIn the test pool, our up motor stopped working, so the ROV didn't perform as well as we hoped. Next time I would spread the weight more evenly and redo the wiring, which had become tangled.",
      "reminder": ""
    },
    {
      "id": "hydraulic-typing-arm",
      "title": "Hydraulic Typing Arm",
      "role": "Team member — design, CAD and build",
      "year": "2025",
      "summary": "A syringe-powered hydraulic robotic arm that rotates and presses down to type on a keyboard.",
      "tags": "Hydraulics, Fusion 360, Woodworking, 3D printing",
      "featured": true,
      "source": "",
      "live": "",
      "cover": "",
      "body": "In Introduction to Engineering, we researched how hydraulics are used across industries, from agriculture to heavy machinery, and then built a hydraulic machine of our own: a robotic arm that types on a keyboard.\n\n## How it works\nWater-filled syringes act as the hydraulic cylinders. Pushing one syringe drives its partner to bend the arm down, so a pointer presses a key. The base twists to swing the pointer across to different keys.\n\n## Building it\nWe planned the arm in Fusion 360, working out the angle the typer needed to sit at and where each syringe would mount. Then we built it from plywood:\n\n- Measured and cut the pieces, then sanded them\n- Drilled the holes on the drill press and cut wooden spacers on the bandsaw\n- 3D printed custom syringe holders and fastened the attachment with machine screws\n\nFitting the syringes into the wood was harder than expected, so we redesigned around pointers and printed holders that held each syringe securely. We also trimmed the spacers to give the arm more rotation.\n\n## Result\nIn testing, the arm successfully typed out the word \"hello.\"",
      "reminder": ""
    }
  ]
};
