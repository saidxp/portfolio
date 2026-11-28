/**
 * My Journey — chronological development story.
 * Content-only data; presentation lives in experience.component.
 */

export interface JourneyProject {
  name: string;
  summary: string;
  concepts: string[];
  github?: string;
  badge?: string;
  featured?: boolean;
}

export interface JourneyStage {
  number: string;
  label: string;
  title: string;
  narrative: string;
  concepts: string[];
  repository?: { name: string; github: string };
}

export interface JourneyMilestone {
  id: string;
  mapLabel: string;
  era: string;
  phase: string;
  title: string;
  narrative: string;
  concepts?: string[];
  projects?: JourneyProject[];
  stages?: JourneyStage[];
  insight: string;
}

export const JOURNEY: JourneyMilestone[] = [
  {
    id: 'first-computer',
    mapLabel: 'A first question',
    era: '2005',
    phase: 'The First Curiosity',
    title: 'How does this machine actually work?',
    narrative:
      'My first interaction with a computer happened around 2005, when I was still a child. I did not know anything about programming or computer science yet, but one question stayed with me: how does this machine actually work? That simple curiosity became the thread that runs through everything I have built since.',
    insight:
      'Before I could write a single line of code, I was already asking the question that defines engineering: not just what a system does, but how it works underneath.'
  },
  {
    id: '1337-piscine',
    mapLabel: 'The first Piscine',
    era: '1337',
    phase: 'The First Attempt',
    title: 'Trying the 1337 Piscine',
    narrative:
      'Later, I attempted the 1337 Piscine. I did not pass, but the experience was far from wasted. It showed me that my interest went deeper than simply using computers — I wanted to understand how they operate and how software is created. It also gave me a clearer, more honest perspective on how challenging programming really is.',
    concepts: ['Programming fundamentals', 'Problem-solving under pressure', 'Self-assessment'],
    insight:
      'Not passing taught me more about commitment than passing would have. I learned to separate curiosity from skill, and to respect the gap between wanting to understand and actually understanding.'
  },
  {
    id: 'learning-c',
    mapLabel: 'Learning C',
    era: 'FreeCodeCamp',
    phase: 'My First Steps with C',
    title: 'Learning to walk through code',
    narrative:
      'I discovered a C programming tutorial on FreeCodeCamp. It was around four hours long, but it took me roughly a month to complete. This was my real turning point. I started experimenting, testing ideas, making mistakes, fixing problems, and exploring beyond the examples. It felt like learning to walk — falling, getting back up, and continuing to explore.',
    concepts: ['C language', 'Variables and control flow', 'Compilation', 'Debugging'],
    insight:
      'Speed of learning was never the point. What mattered was that I stopped following instructions and started asking "what if?" — the moment a tutorial became an experiment.'
  },
  {
    id: 'zone01-oujda',
    mapLabel: 'Joining Zone01',
    era: 'Zone01 Oujda',
    phase: 'A New Opportunity',
    title: 'The selection Piscine',
    narrative:
      'I discovered Zone01 Oujda and took part in its selection Piscine. I faced challenging programming problems and began developing my problem-solving skills using Go. I completed the final exam with a result of 8/10 and was accepted into the 01-EDU program.',
    concepts: ['Go fundamentals', 'Algorithmic problem-solving', 'Peer-based learning'],
    insight:
      'The 8/10 was not just a score — it was proof that curiosity and deliberate practice could turn an interest into measurable ability, and that I had found an environment built around building, not just studying.'
  },
  {
    id: 'go-foundations',
    mapLabel: 'Building with Go',
    era: '01-EDU',
    phase: 'Building My Foundations with Go',
    title: 'Learning computer science through projects',
    narrative:
      'The learning environment at 01-EDU pushed me to understand programming concepts through practical projects. Each project introduced a new area of computer science — from the filesystem to algorithms, from HTTP to TCP/IP, from concurrency to the fundamentals of web applications.',
    projects: [
      {
        name: 'Go-Reloaded',
        github: 'https://github.com/saidxp/go-reloaded',
        summary: 'File parsing and filesystem operations, command-line flags and conditional behavior, string manipulation and file generation.',
        concepts: ['Filesystem I/O', 'CLI flags', 'String processing']
      },
      {
        name: 'ASCII Art',
        github: 'https://github.com/saidxp/ascii-art',
        summary: 'Reading file contents, understanding bytes and output, writing results to standard output and files.',
        concepts: ['Bytes and encoding', 'Standard streams', 'File output']
      },
      {
        name: 'ASCII Art Web',
        github: 'https://github.com/saidxp/Ascii-art-web/',
        summary: 'Building an HTTP server, connecting backend processing with a browser, understanding HTTP requests and responses.',
        concepts: ['HTTP server', 'Request / response cycle', 'Backend ↔ browser']
      },
      {
        name: 'Groupie Tracker',
        github: 'https://github.com/saidxp/groubie-tracker',
        summary: 'Consuming external APIs, processing and manipulating structured data.',
        concepts: ['REST APIs', 'JSON', 'Data transformation']
      },
      {
        name: 'Lem-in',
        github: 'https://github.com/saidxp/lemin',
        summary: 'Graph data structures, BFS, DFS, and Dijkstra algorithms, pathfinding and collision avoidance.',
        concepts: ['Graphs', 'BFS / DFS', 'Dijkstra', 'Pathfinding']
      },
      {
        name: 'Forum',
        github: 'https://github.com/saidxp/forum',
        summary: 'My first web application using Go, HTML, and CSS — server-side rendering with Go templates, authentication, registration, login, posts, likes, and comments.',
        concepts: ['Server-side rendering', 'Authentication', 'Client–server–database']
      },
      {
        name: 'Net-Cat',
        github: 'https://github.com/saidxp/net-cat',
        summary: 'TCP networking and socket programming, listening for and accepting client connections, concurrent client handling using goroutines.',
        concepts: ['TCP / sockets', 'Concurrency with goroutines', 'Network communication']
      }
    ],
    insight:
      'Go gave me a clean model for thinking about systems: explicit data flows, simple concurrency, and a standard library that made low-level ideas approachable. Each project peeled back another layer of how software really works.'
  },
  {
    id: 'browser-architecture',
    mapLabel: 'Inside the browser',
    era: 'JavaScript',
    phase: 'Discovering the Browser',
    title: 'From the server to the interactive client',
    narrative:
      'After building my Go foundations, I moved into the JavaScript Piscine. I strengthened my understanding of JavaScript through exercises, checkpoints, and practical problem-solving. This introduced me to browser programming and interactive applications — and to how frontend and backend systems communicate through APIs and databases.',
    projects: [
      {
        name: 'Bomberman',
        github: 'https://github.com/saidxp/make-your-game',
        summary: 'Working with coordinates and the DOM, implementing a game loop, handling player movement and collision detection, and understanding the browser as an interactive environment.',
        concepts: ['DOM manipulation', 'Game loop', 'Collision detection', 'Browser interaction']
      },
      {
        name: 'Multiplayer Game — Node.js & WebSockets',
        github: 'https://github.com/saidxp/Bomberman-DOM',
        badge: 'Custom Real-Time Architecture',
        featured: true,
        summary: 'A multiplayer game environment built with a Node.js server and a custom JavaScript framework running in the browser. The server manages multiple connected players through WebSockets, synchronizes game-state updates in real time, and demonstrates how client-side state and server-side communication work together in a concurrent interactive environment.',
        concepts: ['Node.js server', 'WebSockets', 'Real-time synchronization', 'Concurrent players', 'Game-state management']
      },
      {
        name: 'Custom JavaScript Framework',
        github: 'https://github.com/saidxp/mini-framework',
        badge: 'Exploring Frontend Internals',
        featured: true,
        summary: 'A custom JavaScript framework built to understand how frontend frameworks manage application state and update the DOM. It implements state management, routing, custom hooks inspired by the useState and useEffect patterns, virtual-DOM diffing, and targeted DOM updates — applying only the necessary changes instead of re-rendering everything.',
        concepts: ['State management', 'Routing', 'Hooks (useState / useEffect patterns)', 'Virtual DOM diffing', 'Targeted DOM updates', 'Component-based UI']
      },
      {
        name: 'Realtime Forum',
        github: 'https://github.com/saidxp/real-time-forum',
        summary: 'Separating a Go backend from a JavaScript frontend, consuming JSON APIs, building a single-page application, managing authentication state, and implementing real-time communication with WebSockets.',
        concepts: ['SPA architecture', 'JSON APIs', 'Authentication state', 'WebSockets']
      },
      {
        name: 'GraphQL',
        github: 'https://github.com/saidxp/graphql',
        summary: 'Consuming a GraphQL API, requesting only the data needed, building interfaces from retrieved information.',
        concepts: ['GraphQL', 'Declarative data fetching', 'API-driven UI']
      },
      {
        name: 'Social Network',
        github: 'https://github.com/saidxp/social-network',
        summary: 'Building a full-stack application using Go and SQLite — authentication and authorization, users, profiles, groups, posts, interactions, follow/unfollow and accept/reject workflows, relational data, and real-time chat.',
        concepts: ['Full-stack development', 'Authorization', 'Relational data', 'Real-time chat']
      }
    ],
    insight:
      'The JavaScript Piscine completed the picture. I could now think across the whole stack — from a Go server and a database to a browser client exchanging data in real time — and, through the custom framework, understand the internals that make modern frontend architectures work.'
  },
  {
    id: 'systems-infrastructure',
    mapLabel: 'Linux & networks',
    era: 'Systems',
    phase: 'Beyond application code',
    title: 'Systems, Architecture & Infrastructure',
    narrative:
      'I could follow a request from a browser to a backend, but I still had questions about the machine running my code. I started with a command at a shell prompt and worked outwards: first to a process, then to a server, and eventually to the network around it.',
    stages: [
      {
        number: '01',
        label: 'Rust & operating systems',
        title: 'What happens after I press Enter?',
        repository: { name: '0-Shell', github: 'https://github.com/saidxp/0-shell' },
        narrative:
          'I completed the Rust Piscine and built 0-Shell. A command looked like a line of text at the prompt, but executing it meant working with processes and system calls. Writing the shell helped me separate what my program did from what it asked the kernel to do on its behalf.',
        concepts: ['0-Shell', 'System calls', 'Process execution']
      },
      {
        number: '02',
        label: 'Java & software architecture',
        title: 'Giving each part of 01-Blog a job',
        repository: { name: '01-Blog', github: 'https://github.com/saidxp/01-BLOG/' },
        narrative:
          'In the Java Piscine, which I also completed, I met a different kind of boundary. In 01-Blog, my Spring Boot project, accepting an API request, deciding whether a user could publish, and saving a post were three different responsibilities. Object-oriented design and design patterns helped me decide where each belonged and what could change independently.',
        concepts: ['Spring Boot', 'Authentication & authorization', 'Database access']
      },
      {
        number: '03',
        label: 'Linux administration',
        title: 'Getting to know the host',
        narrative:
          'Installing Debian in virtual machines shifted my attention from the application to its host. I partitioned disks, managed logical volumes, configured network adapters and static addresses, and worked with system services. In a login-security lab, I managed users, groups and file permissions, explored PAM, and configured SSH to require public keys rather than passwords.',
        concepts: ['Virtualization & hypervisors', 'LVM', 'Identity & access']
      },
      {
        number: '04',
        label: 'Networking',
        title: 'Connecting two subnets through one gateway',
        narrative:
          'I turned a Debian server into a router between two subnets. One client had a static address; the other received its settings through DHCP. Following traffic from those clients helped me distinguish what DNS resolves, what routing and IP forwarding deliver, what NAT translates, and what the firewall allows across a subnet boundary.',
        concepts: ['Addressing & DNS', 'Packet forwarding', 'Firewall policy']
      },
      {
        number: '05',
        label: 'Remote access security',
        title: 'One way in for administration',
        narrative:
          'Once the subnets could communicate, I had to decide who should be able to reach them. I made the gateway a bastion host and used SSH ProxyJump to administer the internal clients without exposing them directly. Hardening SSH was about the path a login could take, not just the settings on the destination machine.',
        concepts: ['Bastion host', 'SSH ProxyJump', 'Network segmentation']
      },
      {
        number: '06',
        label: 'Vulnerability assessment',
        title: 'Checking whether my access rules held',
        narrative:
          'In my own lab, I introduced weaknesses on a server and compared the services I could reach with the access I intended. I reviewed the firewall and SSH settings, corrected the issues I found, and repeated the same checks. Re-testing gave me evidence of what had changed rather than just a better-looking configuration.',
        concepts: ['Service exposure', 'Hardening', 'Verification']
      },
      {
        number: '07',
        label: 'Cloud & distributed architecture',
        title: 'Following a request between services',
        narrative:
          'The lab gave me a model for studying microservices in the cloud. When one service calls another, I now picture the processes, the hosts they run on, the network path between them, and the access rules at each end. A box and an arrow on an architecture diagram now raise concrete questions about where code runs and how it communicates.',
        concepts: ['Microservices', 'Service-to-service communication', 'Layered security']
      }
    ],
    insight:
      'I used to ask whether a feature worked. Now I also ask what it depends on and who can reach it. Those questions connect the choices I make in application code to the machines that will run it.'
  },
  {
    id: 'today',
    mapLabel: 'Systems thinking',
    era: 'Today',
    phase: 'My Evolution as a Developer',
    title: 'Understanding systems, not just code',
    narrative:
      'Today I approach software development with a much broader understanding of how applications and systems work. My interest goes beyond writing code. I want to understand how components interact, how data flows through an application, how systems communicate, and how different technical concepts connect. I keep developing my skills through practical projects, experimentation, problem-solving, and a deeper exploration of computer science.',
    concepts: [
      'System design',
      'Backend & full-stack architecture',
      'APIs and real-time communication',
      'Databases and data modeling',
      'Linux, networking & infrastructure'
    ],
    insight:
      'The journey from that childhood question to today is one of expanding scope — from a single machine, to a program, to a network, to a complete system. I build software the same way I learned it: by understanding how each part works, and how it fits into the whole.'
  }
];
