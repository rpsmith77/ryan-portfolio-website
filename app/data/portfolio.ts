export type JobData = {
    title: string;
    company: string;
    date: string;
    description: readonly string[];
};

export type ProjectData = {
    title: string;
    subtitle: string;
    description: string;
    builtWith: readonly string[];
    image?: string;
    website?: string;
};

export const jobs = [
    {
        title: 'Software Engineer',
        company: 'Thales',
        date: 'May 2023 - Present',
        description: [
            'Resolved hardware-software integration blockers for a flagship airline\'s 270-aircraft fleet ahead of customer acceptance testing, including an undocumented third-party seat controller defect isolated through lab log analysis, helping keep the program on schedule.',
            'Proposed and built automation for a manual certificate update that takes video-on-demand offline on in-service aircraft if missed, extending an existing build pipeline to validate new certificate chains and produce over-the-air update packages.',
            'Serve as primary engineer for legacy inflight entertainment (IFE) systems across 4 software baselines and 3 airline customers, owning root cause analysis and critical bug fixes in largely undocumented code.',
            'Ended a month-long video-on-demand outage on 28 aircraft by reconstructing the missing rollout steps of a stalled update, with no code change, avoiding a costly verification cycle.',
            'Led sprint ceremonies as rotating Scrum Master for a 7-9 person team, and mentored ~20 graduates over two years through projects presented to senior leadership.',
            'Stack: Linux, C++, Python, Java, Bash, Docker, GitLab CI/CD, Jenkins, Bamboo, Amazon Kiro',
        ],
    },
    {
        title: 'Software Engineer Intern',
        company: 'Intevations LLC',
        date: 'September 2021 - May 2022',
        description: [
            'Built the JavaScript front end for a Flask-based job data analysis tool supporting veteran career placement.',
            'Led requirements gathering with stakeholders and set up a CI/CD pipeline with automated testing and deployment.',
        ],
    },
] satisfies readonly JobData[];

export const featuredProjects = [
    {
        title: 'Realtime NYC Subway Map Visualization',
        subtitle: 'Real-time LED visualization of NYC subway train locations using MTA data and an ESP32 microcontroller.',
        description: 'I built a physical LED map of the NYC subway that mirrors train locations in real time. A containerized Python (Flask) server pulls GTFS-Realtime data from the MTA and streams it over WebSockets to an ESP32, which runs custom C++ firmware to manage real-time state for 500+ LEDs and keep a persistent connection alive 24/7. It was a fun mix of embedded systems, live data processing, and a fair amount of soldering to get the whole thing working end to end.',
        builtWith: ['C++', 'Python (Flask)', 'Docker', 'WebSockets', 'ESP32', 'PlatformIO', 'GTFS-Realtime'],
        image: '/mta-svgrepo-com.svg',
        website: 'https://github.com/rpsmith77/nyc-subway-map',
    },
    {
        title: 'WDW Live Information',
        subtitle: 'React web app that displays current wait times, next show times, and restaurant walk-up availability for each Walt Disney World theme park.',
        description: 'Displays the wait time and status of every ride, the show status and next showtime, and restaurant walk-up availability at the four main Walt Disney World theme parks by using themepark.wiki\'s RESTful API.',
        builtWith: ['React', 'NodeJS', 'Javascript', 'RESTful API', 'GitHub Pages'],
        image: '/brand-disney.svg',
        website: 'https://rpsmith77.github.io/wait_times/',
    },
    {
        title: 'Live MLB Scoreboard (Wrigley Field Replica)',
        subtitle: 'A replica of Wrigley Field\'s hand-operated scoreboard, built from 15 LED panels and driven by live MLB data.',
        description: 'A Python service on a Raspberry Pi tracks every game in progress through the MLB Stats API. A Rust renderer turns that into frames, and Rust firmware on an RP2350 microcontroller drives the panels. A Svelte web app controls the board and can pull up any date back to 1901 from an archive of more than 45,000 days of games. The software is running on a Raspberry Pi and Pico now, and the full 15-panel build is in progress.',
        builtWith: ['Python', 'Rust', 'TypeScript', 'Svelte', 'Raspberry Pi', 'RP2350', 'WebSockets', 'SQLite', 'Docker Compose'],
        image: '/baseball-field-1-svgrepo-com.svg',
    },
    {
        title: 'Accessible Generative Art',
        subtitle: 'Randomly generated art that intentionally uses a color-blind-friendly color palette.',
        description: 'Art should be accessible. About 5% of the world has some form of color blindness, but it\'s rarely considered when something is being designed. That\'s not out of malice; most designers just never run into the problem themselves. My program makes a conscious effort to include people with color blindness by using a color-blind-friendly palette. It randomly generates art and saves it as an SVG, randomizing the background color, number of shapes, and shape types along the way. Since it\'s SVG, the art scales losslessly.',
        builtWith: ['Python', 'Hackathon', 'Award-Winning', 'Pycairo', 'SVG', 'NumPy'],
        image: '/art-gallery.svg',
        website: 'https://devpost.com/software/generative-art-z7swoc',
    },
] satisfies readonly ProjectData[];

export const otherProjects = [
    {
        title: 'RedDictio',
        subtitle: 'Uses machine learning to analyze subreddit comments for hate and toxicity.',
        description: 'RedDictio was a team project to test our ability to build a webpage, connect it to a hosted database, scrape comments from Reddit, and score them with a neural network. It touched on a bit of everything: database design, data engineering, data science, machine learning, cloud computing, and web development.',
        builtWith: ['Python', 'Flask', 'API', 'Google Cloud', 'AWS', 'Docker', 'SQL', 'Keras'],
        website: 'https://github.com/rpsmith77/RedDictio',
    },
    {
        title: 'Military-to-Civilian Terminology Translation Tool: Analysis of Job Data in Technology',
        subtitle: 'Using real job postings to help veterans make resumes to transition from military to civilian jobs.',
        description: 'Part of my senior project, my teammates and I built a system that scrapes Indeed for job postings in tech-related fields, then uses NLP to analyze the data. That data feeds into resume creation, and users can see the source of each data point and click through to the original job posting if they want to apply.',
        builtWith: ['Python', 'Flask', 'AWS', 'NLP', 'MySQL', 'GitHub', 'Docker', 'Jira', 'Beautiful Soup'],
        website: 'https://github.com/rpsmith77/Senior_Project',
    },
    {
        title: 'Manufacturing Production Prototype',
        subtitle: 'Simulates the creation, production, and logging for a manufacturing plant.',
        description: 'This project is a prototype for a manufacturing plant. It has a database that stores the products it can produce and logs each production run, including the product\'s serial number and the date it was produced. It was a semester-long project for COP 3003, Object-Oriented Programming, meant to demonstrate a working knowledge of encapsulation, polymorphism, inheritance, and abstraction.',
        builtWith: ['Gradle', 'Java', 'JavaFX', 'Scene Builder', 'IntelliJ', 'H2 DB', 'OOP'],
        website: 'https://github.com/rpsmith77/ProductionProject',
    },
    {
        title: 'Asteroids!',
        subtitle: 'Modified version of the classic arcade game Asteroids!',
        description: 'I built a modified version of the classic arcade game Asteroids using C++, SFML, and OpenGL, with a simple vector-math-based physics engine to give the spaceship realistic motion as it navigates the asteroid field.',
        builtWith: ['C++', 'SFML', 'OpenGL', 'OOP', 'Xcode'],
        website: 'https://github.com/rpsmith77/Asteroids',
    },
    {
        title: 'Traffic Light Simulator',
        subtitle: 'A traffic light prototype with a pedestrian crosswalk.',
        description: 'I built this traffic light using assembly language, hand-wiring it myself. It uses global interrupts, pointer arrays, and timers so the microcontroller can respond to external events in real time, manage data more efficiently, and trigger events at specific intervals.',
        builtWith: ['Assembly', 'Arduino', 'Atmel Studio'],
        website: 'https://github.com/rpsmith77/AssemblyTrafficLightSim',
    },
    {
        title: 'Pathfinding Visualizer',
        subtitle: 'KnightHacks 2020 entry: visualizes how the A* pathfinding algorithm works.',
        description: 'The user picks the start and end nodes and can place walls or obstacles on the grid. The program then runs a pathfinding algorithm (A* in this case) to find the shortest path, visualizing which nodes it searches along the way and the final path it finds. It\'s a handy way to see how different pathfinding algorithms behave in different scenarios.',
        builtWith: ['Python', 'Pygame', 'A*', 'PyCharm'],
        website: 'https://github.com/rpsmith77/KnightHacks',
    },
] satisfies readonly ProjectData[];
