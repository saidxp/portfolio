/**
 * Project data — Selected real-world engineering projects with deep architectural focus.
 * Categorized into Tier 1 (Major Case Studies) and Tier 2 (Supporting Systems).
 */

export interface ArchitectureLayer {
  id: string;
  name: string;
  badge: string;
  description: string;
  tech: string;
  role: string;
  keyResponsibilities: string[];
}

export interface StateMachineNode {
  id: string;
  name: string;
  role: 'Customer' | 'Staff / Agent' | 'Admin' | 'System';
  desc: string;
  badgeClass: string;
}

export interface StateTransition {
  from: string;
  to: string;
  action: string;
  actor: string;
  guard?: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
}

export interface RequestLifecycleStep {
  step: string;
  title: string;
  layer: string;
  detail: string;
  method?: string;
}

export type ProjectTopic = 'backend' | 'fullstack' | 'frontend' | 'realtime' | 'systems';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year?: string;
  tier: 1 | 2;
  featured: boolean;

  // Overview
  problem: string;
  solution: string;
  tags: string[];

  // Deep Case Study (Tier 1)
  overview: string;
  problemStatement: string;
  architecture: string[];
  architectureLayers?: ArchitectureLayer[];
  stateMachine?: {
    nodes: StateMachineNode[];
    transitions: StateTransition[];
  };
  metrics?: ProjectMetric[];
  requestLifecycle?: RequestLifecycleStep[];
  techStack: { name: string; purpose: string }[];
  engineeringDecisions: { decision: string; why: string; alternative: string }[];
  challenges: { challenge: string; solution: string }[];
  failureStory?: string;
  keyLearnings: string[];
  constraints?: string[];
  highlights?: string[];

  // Links & Docs
  github: string;
  live?: string;
  srsDoc?: string;
}

interface PortfolioProject extends Project {
  topics: ProjectTopic[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'go-nextjs-social-network',
    github: 'https://github.com/saidxp/social-network',
    topics: ['backend', 'fullstack', 'realtime'],
    title: 'Go / Next.js Social Network',
    subtitle: 'Concurrent Microservices Platform with Real-Time Communication',
    category: 'Go Backend & Full-Stack',
    year: 'Current',
    tier: 1,
    featured: true,

    problem: 'A full-stack social platform for profiles, feeds, groups, chat, and notifications. Go uses lightweight goroutines and runtime scheduling to handle concurrent HTTP and WebSocket clients without assigning one operating-system thread to every connection.',
    solution: 'Built a Next.js frontend backed by a Go API gateway and seven focused Go services for authentication, users, posts, media, chat, groups, and notifications. SQLite migrations provide persistent storage, WebSockets deliver live events, and Docker Compose runs the complete system.',
    tags: ['Go', 'Next.js', 'SQLite', 'WebSockets', 'Docker', 'REST APIs'],

    overview: 'Rox Network is a full-stack social network designed around clear service boundaries. The Next.js application communicates with one Go API gateway, which routes requests to independent domain services. Users can create profiles and posts, follow each other, form groups, create events, exchange messages, and receive notifications in real time.',
    problemStatement: 'A social network combines request-response workflows with long-lived real-time connections. The backend must coordinate authentication, privacy rules, relational data, media access, multiple active sessions, and live message delivery without concentrating every responsibility in one handler or service.',

    constraints: [
      'Authenticate both HTTP requests and long-lived WebSocket connections.',
      'Enforce post privacy, follow relationships, and group membership before access.',
      'Keep connection registries safe when multiple clients connect concurrently.',
      'Persist messages and notifications while also delivering them in real time.'
    ],
    highlights: [
      'Go API gateway with seven focused backend services.',
      'Lightweight goroutines for concurrent HTTP and WebSocket workloads.',
      'Real-time private chat, group chat, and notifications.',
      'Versioned SQLite migrations and Docker Compose orchestration.'
    ],

    architecture: [
      'Next.js 16 frontend using the App Router and shared React contexts',
      'Go API Gateway exposing one entry point and reverse-proxying requests by domain',
      'Go services for auth, users, posts, media, chat, groups, and notifications',
      'Session-cookie authentication shared across HTTP and WebSocket workflows',
      'SQLite persistence managed through versioned SQL migrations',
      'WebSocket channels for private chat, group chat, and live notifications',
      'Docker Compose orchestration for the frontend, gateway, and backend services'
    ],

    architectureLayers: [
      {
        id: 'frontend',
        name: 'Next.js Client Application',
        badge: 'Layer 01 · Client',
        description: 'App Router frontend presenting feeds, profiles, groups, events, chat, and notifications while sharing authentication and application state through React contexts.',
        tech: 'Next.js 16 / React 19 / CSS Modules',
        role: 'User Interface',
        keyResponsibilities: [
          'Consume the REST API through the gateway',
          'Maintain authenticated UI and feature state',
          'Connect to chat and notification WebSocket endpoints'
        ]
      },
      {
        id: 'gateway',
        name: 'Go API Gateway',
        badge: 'Layer 02 · Entry Point',
        description: 'A single public HTTP entry point that applies CORS handling and routes each request or WebSocket upgrade to the correct backend service.',
        tech: 'Go net/http / httputil.ReverseProxy',
        role: 'Routing & Integration',
        keyResponsibilities: [
          'Route domain endpoints to seven focused services',
          'Forward cookies and WebSocket connections',
          'Keep service addresses configurable through environment variables'
        ]
      },
      {
        id: 'services',
        name: 'Domain Microservices',
        badge: 'Layer 03 · Business Logic',
        description: 'Independent Go processes isolate authentication, user, post, media, chat, group, and notification responsibilities behind explicit endpoints.',
        tech: 'Go / net/http / Repository Pattern',
        role: 'Domain Services',
        keyResponsibilities: [
          'Enforce profile, follow, post, group, and media privacy rules',
          'Validate inputs and coordinate domain workflows',
          'Keep handlers separated from SQL repository operations'
        ]
      },
      {
        id: 'realtime',
        name: 'Real-Time Communication',
        badge: 'Layer 04 · Live Events',
        description: 'Chat and notification services upgrade authenticated clients to WebSockets and keep per-user connections available for immediate delivery.',
        tech: 'Gorilla WebSocket / Goroutines / sync.Mutex',
        role: 'Concurrent Connections',
        keyResponsibilities: [
          'Support private and group messaging',
          'Push notification events without polling',
          'Protect shared in-memory connection registries from concurrent access'
        ]
      },
      {
        id: 'persistence',
        name: 'SQLite Persistence',
        badge: 'Layer 05 · Data',
        description: 'A relational schema stores users, sessions, posts, comments, reactions, followers, groups, events, messages, and notifications.',
        tech: 'SQLite / database/sql / golang-migrate',
        role: 'Persistent State',
        keyResponsibilities: [
          'Maintain relational integrity across social features',
          'Apply repeatable versioned schema migrations',
          'Persist chat history and unread message state'
        ]
      },
      {
        id: 'runtime',
        name: 'Container Orchestration',
        badge: 'Layer 06 · Runtime',
        description: 'Docker Compose builds and connects the frontend, API gateway, and seven services with shared database and upload volumes.',
        tech: 'Docker / Docker Compose',
        role: 'Local Deployment',
        keyResponsibilities: [
          'Provide reproducible service startup',
          'Configure service discovery through environment variables',
          'Persist database and media data in named volumes'
        ]
      }
    ],

    techStack: [
      { name: 'Go', purpose: 'HTTP services, gateway routing, concurrent request handling, and WebSocket backends' },
      { name: 'Next.js', purpose: 'App Router frontend for feeds, profiles, groups, and chat' },
      { name: 'SQLite', purpose: 'Relational persistence for users, content, relationships, and messages' },
      { name: 'Gorilla WebSocket', purpose: 'Bidirectional chat and live notification connections' },
      { name: 'Docker Compose', purpose: 'Reproducible orchestration of the frontend, gateway, and services' }
    ],

    engineeringDecisions: [
      {
        decision: 'Use an API gateway in front of focused Go services',
        why: 'The frontend receives one stable API while authentication, posts, chat, groups, media, and notifications remain separated by responsibility.',
        alternative: 'A single monolithic Go server with every route and dependency in one process.'
      },
      {
        decision: 'Use WebSockets for chat and notifications',
        why: 'Long-lived bidirectional connections deliver events immediately and avoid repeated polling requests.',
        alternative: 'Periodic HTTP polling, which adds delay and unnecessary requests.'
      },
      {
        decision: 'Track connections per user and session behind a mutex',
        why: 'A user may open multiple clients, while concurrent handlers need safe access to shared connection maps.',
        alternative: 'One unprotected connection per user, which would lose sessions and introduce data races.'
      },
      {
        decision: 'Use Go for the concurrent backend',
        why: 'Go creates lightweight goroutines for requests and long-lived connections; its runtime schedules them efficiently across OS threads, keeping concurrent network code direct and readable.',
        alternative: 'Manually managing a thread for every client connection.'
      }
    ],

    challenges: [
      {
        challenge: 'Coordinating real-time connections for multiple sessions',
        solution: 'Stored connections by user and session and synchronized registry access with sync.Mutex.'
      },
      {
        challenge: 'Applying privacy rules consistently',
        solution: 'Checked follow state, group membership, post visibility, and media ownership before returning data or delivering messages.'
      },
      {
        challenge: 'Keeping a multi-service application reproducible',
        solution: 'Used environment-based service URLs, versioned migrations, and Docker Compose with persistent volumes.'
      }
    ],

    failureStory: 'Building real-time features showed that a working WebSocket connection is only the start: reconnects, multiple sessions, authorization, shared connection state, persistence, and unread status all need explicit design. Protecting shared maps and separating delivery from storage made the system easier to reason about.',
    keyLearnings: [
      'Go concurrency is based on lightweight goroutines scheduled by the runtime across operating-system threads.',
      'Service boundaries help only when routing, data ownership, and communication contracts remain clear.',
      'Real-time delivery still requires persistent history and authorization checks.',
      'Database migrations and containerized startup make a multi-service system reproducible.'
    ]
  },
  {
    id: 'java-angular-blog',
    github: 'https://github.com/saidxp/01-BLOG/',
    topics: ['backend', 'fullstack', 'realtime'],
    title: 'Java / Spring Boot Blog Platform',
    subtitle: 'Secure Full-Stack Publishing and Moderation System',
    category: 'Java Backend & Full-Stack',
    year: 'Current',
    tier: 1,
    featured: true,

    problem: 'Build a complete publishing platform where users can manage profiles and posts, follow authors, interact with content, receive notifications, and report abuse while administrators moderate the system securely.',
    solution: 'Built a Java 17 and Spring Boot REST backend with an Angular frontend, PostgreSQL persistence, Flyway migrations, JWT authentication, role-based authorization, media uploads, and STOMP WebSocket notifications.',
    tags: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'JWT', 'WebSockets', 'Flyway'],

    overview: 'This full-stack blog platform combines publishing, social interactions, and administration. Users can register, manage profiles, publish media posts, subscribe to authors, like and comment on posts, receive notifications, and submit reports. Administrators can manage users, posts, and reports through dedicated Angular routes and protected Spring endpoints.',
    problemStatement: 'A publishing platform must protect account and content ownership while coordinating public content, authenticated actions, media storage, social relationships, real-time notifications, and administrator-only moderation. These rules need to remain consistent across the Angular client, REST API, security layer, and relational database.',

    constraints: [
      'Only authenticated owners can update or delete their posts and comments.',
      'Administrative endpoints require the ADMIN role.',
      'Duplicate subscriptions and self-subscriptions are rejected.',
      'Database structure is managed through versioned migrations rather than automatic schema generation.'
    ],
    highlights: [
      'Stateless Spring Security filter chain with JWT stored in an HttpOnly cookie.',
      'Feature-oriented controllers, services, repositories, DTOs, and mappers.',
      'Angular domain, application, infrastructure, and presentation layers.',
      'Personal STOMP queues for live user notifications.'
    ],

    architecture: [
      'Angular frontend separated into domain, application, infrastructure, and presentation layers',
      'Spring Boot REST API organized by authentication, users, posts, comments, likes, subscriptions, reports, notifications, and administration',
      'Spring Security with JWT authentication, BCrypt password hashing, and role-protected admin endpoints',
      'Spring Data JPA repositories backed by PostgreSQL',
      'Flyway SQL migrations for repeatable schema evolution',
      'STOMP over WebSockets and SockJS for authenticated per-user notifications',
      'Local media storage with metadata persisted in the database'
    ],

    architectureLayers: [
      {
        id: 'blog-client',
        name: 'Angular Client',
        badge: 'Layer 01 · Presentation',
        description: 'Standalone, lazy-loaded Angular pages cover authentication, feeds, profiles, post management, notifications, and administrator workflows.',
        tech: 'Angular / TypeScript / RxJS',
        role: 'User Interface',
        keyResponsibilities: [
          'Render public and subscription-based feeds',
          'Coordinate use cases through repository interfaces',
          'Maintain authentication and notification state'
        ]
      },
      {
        id: 'blog-api',
        name: 'Spring REST API',
        badge: 'Layer 02 · Application',
        description: 'Feature-oriented controllers and services execute publishing, profile, interaction, reporting, notification, and moderation workflows.',
        tech: 'Java 17 / Spring Boot / Spring MVC',
        role: 'Business Workflows',
        keyResponsibilities: [
          'Validate requests and enforce ownership rules',
          'Map domain data through request and response DTOs',
          'Provide paginated REST resources'
        ]
      },
      {
        id: 'blog-security',
        name: 'Authentication & Authorization',
        badge: 'Layer 03 · Security',
        description: 'A stateless Spring Security chain validates JWT credentials, hashes passwords with BCrypt, and limits administration routes by role.',
        tech: 'Spring Security / JWT / BCrypt',
        role: 'Access Control',
        keyResponsibilities: [
          'Authenticate registration, login, and subsequent requests',
          'Store the access token in an HttpOnly cookie',
          'Protect user actions and ADMIN-only endpoints'
        ]
      },
      {
        id: 'blog-realtime',
        name: 'Notification Channel',
        badge: 'Layer 04 · Real-Time',
        description: 'Spring publishes notifications to private STOMP destinations while the Angular client subscribes through SockJS and updates application state.',
        tech: 'WebSockets / STOMP / SockJS',
        role: 'Live Notifications',
        keyResponsibilities: [
          'Authenticate inbound WebSocket connections',
          'Deliver events to per-user queues',
          'Avoid opening browser WebSockets during server-side rendering'
        ]
      },
      {
        id: 'blog-data',
        name: 'Relational Persistence',
        badge: 'Layer 05 · Data',
        description: 'JPA repositories persist users, posts, subscriptions, likes, comments, notifications, reports, and media metadata in PostgreSQL.',
        tech: 'PostgreSQL / Spring Data JPA / Flyway',
        role: 'Persistent State',
        keyResponsibilities: [
          'Maintain relationships and content state',
          'Apply versioned database migrations',
          'Support paginated content and administration queries'
        ]
      }
    ],

    techStack: [
      { name: 'Java 17', purpose: 'Backend domain logic and application services' },
      { name: 'Spring Boot', purpose: 'REST endpoints, security, validation, persistence, and WebSocket messaging' },
      { name: 'Angular', purpose: 'Layered frontend for user and administrator workflows' },
      { name: 'PostgreSQL', purpose: 'Relational persistence for accounts, content, interactions, and moderation' },
      { name: 'Flyway', purpose: 'Versioned and repeatable database schema changes' },
      { name: 'JWT', purpose: 'Stateless authentication carried in an HttpOnly cookie' },
      { name: 'STOMP WebSockets', purpose: 'Private real-time notification delivery' }
    ],

    engineeringDecisions: [
      {
        decision: 'Use a layered, feature-oriented architecture',
        why: 'Authentication, posts, users, reports, and notifications remain focused while controllers, services, repositories, DTOs, and mappers have clear responsibilities.',
        alternative: 'Place request handling, business rules, and persistence directly inside controllers.'
      },
      {
        decision: 'Use stateless JWT authentication with an HttpOnly cookie',
        why: 'Spring Security can authenticate each request without server sessions while preventing frontend JavaScript from directly reading the token.',
        alternative: 'Store the access token in browser-accessible local storage.'
      },
      {
        decision: 'Use Flyway instead of automatic schema generation',
        why: 'Explicit SQL migrations make every database change ordered, reviewable, and reproducible.',
        alternative: 'Let Hibernate modify the schema automatically at runtime.'
      },
      {
        decision: 'Use user-specific STOMP destinations for notifications',
        why: 'Each authenticated client receives only its own live notification stream through a defined messaging destination.',
        alternative: 'Poll the notification REST endpoint repeatedly.'
      }
    ],

    challenges: [
      {
        challenge: 'Keeping authorization consistent across content and moderation actions',
        solution: 'Combined route-level Spring Security rules with service-level ownership and business-rule checks.'
      },
      {
        challenge: 'Integrating JWT authentication with WebSocket connections',
        solution: 'Added an inbound channel interceptor and published events through authenticated user destinations.'
      },
      {
        challenge: 'Using browser-only WebSocket libraries with Angular server-side rendering',
        solution: 'Skipped connection setup outside the browser and loaded SockJS dynamically on the client.'
      },
      {
        challenge: 'Evolving a relational model with many connected features',
        solution: 'Created ordered Flyway migrations for users, subscriptions, posts, likes, comments, notifications, reports, and media.'
      }
    ],

    failureStory: 'The real-time notification client exposed an important frontend boundary: browser WebSocket code cannot run during server-side rendering. Guarding the connection by runtime environment and loading SockJS only in the browser made the integration compatible with Angular SSR.',
    keyLearnings: [
      'Security requires both endpoint permissions and domain ownership checks.',
      'Explicit migrations provide safer control over a growing relational schema.',
      'DTO and mapper boundaries keep API contracts separate from persistence entities.',
      'Real-time features must account for authentication, user-specific routing, and server-side rendering.'
    ]
  },
  {
    id: 'real-time-forum',
    github: 'https://github.com/saidxp/real-time-forum',
    title: 'Real-Time Forum',
    subtitle: 'Public discussions and private messaging',
    category: 'Full-Stack & Real-Time',
    topics: ['backend', 'fullstack', 'realtime'],
    tier: 2,
    featured: false,
    problem: 'Two people should be able to chat while browsing the forum, then reopen their conversation later without losing it.',
    solution: 'Go serves a vanilla JavaScript app. HTTP loads saved messages from SQLite; WebSockets deliver new messages and unread notifications.',
    tags: ['Go', 'JavaScript', 'SQLite', 'WebSockets'],
    overview: 'Members publish posts by category, leave comments and reactions, and start one-to-one conversations without leaving the page.',
    problemStatement: 'Opening a conversation and waiting for the next message are different operations. The first needs a page of stored history; the second needs the server to notify the browser when a new message arrives.',
    architecture: [
      'The browser identifies the signed-in member through a cookie-backed session.',
      'Opening a chat requests a page of history over HTTP. The Go handler reads the conversation from SQLite and marks incoming messages as read.',
      'A goroutine coordinates each live room through channels. A separate notification socket updates the inbox even when that room is closed.'
    ],
    techStack: [
      { name: 'Go', purpose: 'Serve HTTP requests and coordinate active chat rooms.' },
      { name: 'SQLite', purpose: 'Keep forum content and private messages after clients disconnect.' },
      { name: 'JavaScript', purpose: 'Update the thread, active conversation, and unread badges in place.' },
      { name: 'WebSockets', purpose: 'Push chat messages and notifications to connected browsers.' }
    ],
    engineeringDecisions: [{
      decision: 'Load history on demand and push only live events',
      why: 'A returning reader can page through old messages without polling the database to discover each new one.',
      alternative: 'Repeatedly fetch the conversation over HTTP to check for new messages.'
    }],
    challenges: [{
      challenge: 'Show an unread message when the recipient is reading a different thread',
      solution: 'Keep the notification connection separate from the open chat room so the inbox can update independently.'
    }],
    keyLearnings: ['A live connection tells the browser what just happened. Stored history tells it what happened while it was away.']
  },
  {
    id: 'bomberman-dom',
    github: 'https://github.com/saidxp/Bomberman-DOM',
    title: 'Bomberman DOM',
    subtitle: 'A multiplayer browser game on an HTML board',
    category: 'Real-Time Multiplayer',
    topics: ['fullstack', 'frontend', 'realtime'],
    tier: 2,
    featured: false,
    problem: 'When two players move at once, every browser needs to agree on which tiles are occupied and which moves count.',
    solution: 'Players send directions over WebSockets. A Node.js server checks each move against the shared board and broadcasts the result for every browser to render.',
    tags: ['JavaScript', 'Node.js', 'WebSockets', 'Virtual DOM'],
    overview: 'Two to four players meet in a lobby, chat, and enter a destructible arena. A custom virtual DOM draws the board with positioned HTML elements rather than a canvas.',
    problemStatement: 'If each browser decides where a player lands or which blocks disappear, players can end up playing on different boards.',
    architecture: [
      'The Node.js process serves the browser assets and holds the match state in memory.',
      'The game rules check movement, resolve timed blasts against the board, and determine damage and respawns.',
      'Each browser applies WebSocket events to its local state and renders the updated players, blocks, and power-ups.'
    ],
    techStack: [
      { name: 'Node.js', purpose: 'Run one shared match and resolve player actions.' },
      { name: 'WebSockets', purpose: 'Carry lobby chat, player input, and game events using the ws library.' },
      { name: 'Virtual DOM', purpose: 'Translate the client’s view of the board into positioned HTML elements.' }
    ],
    engineeringDecisions: [{
      decision: 'Send a direction, not a destination',
      why: 'The server can reject a move into a wall before any browser treats the new position as part of the match.',
      alternative: 'Let each browser choose its new coordinates and relay those coordinates to the other players.'
    }],
    challenges: [{
      challenge: 'Give every player the same outcome when a blast reaches a block',
      solution: 'The server traces the blast against the shared board, resolves what it hits, and sends the outcome to the clients.'
    }],
    keyLearnings: ['Keyboard input is a request; an accepted move is a shared fact. Keeping those separate makes multiplayer behavior easier to follow.']
  },
  {
    id: 'make-your-game',
    github: 'https://github.com/saidxp/make-your-game',
    title: 'Bomberman — Single Player',
    subtitle: 'Make Your Game: ten timed levels in the browser',
    category: 'Browser Game Development',
    topics: ['frontend', 'fullstack'],
    tier: 2,
    featured: false,
    problem: 'Enemies keep moving and bomb fuses keep ticking even when the player releases the arrow keys. Keyboard events alone cannot drive the game.',
    solution: 'A JavaScript game loop uses requestAnimationFrame to update the player, bombs, and enemies with the same frame timestamp. A separate Go API saves scores.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Go'],
    overview: 'Clear every enemy before the clock runs out to advance to the next maze. Destructible blocks can hide power-ups, and each of the ten levels is defined in a JSON map.',
    problemStatement: 'Holding an arrow key should keep the player moving without relying on the keyboard’s repeat rate. Releasing it should stop the player, not the rest of the maze.',
    architecture: [
      'Keyboard handlers track which arrows are held. On the next active frame, the player checks movement and updates its HTML element with a CSS transform.',
      'The loop updates bombs and enemies, removes spent bombs and defeated enemies, then checks whether the level is complete.',
      'The browser runs the game. The Go server serves its assets and stores submitted scores in a local JSON file for the leaderboard.'
    ],
    techStack: [
      { name: 'JavaScript', purpose: 'Track input and run the game loop with requestAnimationFrame.' },
      { name: 'HTML and CSS', purpose: 'Display the maze and position the player on screen.' },
      { name: 'Go', purpose: 'Serve the game and handle score submissions and rankings.' }
    ],
    engineeringDecisions: [{
      decision: 'Read held keys during the frame update',
      why: 'The player and enemies can move on the same frame even when no new keyboard event arrives.',
      alternative: 'Move the player directly in a repeating keydown handler.'
    }],
    challenges: [{
      challenge: 'Resume from pause without starting a second animation loop',
      solution: 'While paused, the loop still requests the next frame but skips gameplay updates. Resuming lets that same loop update the maze again.'
    }],
    keyLearnings: ['A key press records what the player wants to do. The game loop decides when that input changes what appears on screen.']
  },
  {
    id: 'mini-framework',
    github: 'https://github.com/saidxp/mini-framework',
    title: 'Mini Framework',
    subtitle: 'From a state change to a DOM update',
    category: 'Frontend Engineering',
    topics: ['frontend'],
    tier: 2,
    featured: false,
    problem: 'What actually happens between checking off a todo and seeing the updated list in the browser?',
    solution: 'A JavaScript renderer stores component state, schedules a render in a microtask, and patches the real DOM by comparing the previous and next virtual trees.',
    tags: ['JavaScript', 'Virtual DOM', 'Hash Routing'],
    overview: 'A TodoMVC app exercises the framework: users can add, edit, complete, and delete items, or switch between All, Active, and Completed through the URL hash.',
    problemStatement: 'The app describes what the list should look like. The framework has to remember values between renders and decide what to change on screen.',
    architecture: [
      'Toggling a todo calls a state setter. The value changes in its hook slot and the renderer schedules an update.',
      'The renderer resolves the component tree, compares children by position, patches compatible DOM nodes, and replaces nodes that no longer match.',
      'Effects run after the patch. The routing hook listens for hash changes so browser navigation can switch the list filter.'
    ],
    techStack: [
      { name: 'JavaScript', purpose: 'Implement the renderer and hooks inspired by useState and useEffect.' },
      { name: 'DOM APIs', purpose: 'Create, patch, and replace the browser nodes described by components.' },
      { name: 'Hash Routing', purpose: 'Reflect the active TodoMVC filter in the URL without a page reload.' }
    ],
    engineeringDecisions: [{
      decision: 'Schedule one pending render instead of rendering inside every setter',
      why: 'State changes made before the queued microtask runs can share a single render and patch.',
      alternative: 'Resolve the component tree synchronously on every state change.'
    }],
    challenges: [{
      challenge: 'Rerun an effect only when its dependencies change',
      solution: 'Store the previous dependencies and cleanup callback in a hook slot. When dependencies change, run the old cleanup before the new effect.'
    }],
    keyLearnings: ['A component can run again without rebuilding the whole page. Rendering computes the next tree; patching decides which DOM nodes change.']
  },
  {
    id: 'net-cat',
    github: 'https://github.com/saidxp/net-cat',
    title: 'Net-Cat',
    subtitle: 'Two chat rooms over raw TCP',
    category: 'Systems & Networking',
    topics: ['backend', 'realtime', 'systems'],
    tier: 2,
    featured: false,
    problem: 'Several terminal clients share one TCP server, but a message sent in one room should never appear in the other.',
    solution: 'A Go handler reads each admitted connection. A shared dispatcher uses the room attached to each message to choose its recipients and record it in the right transcript.',
    tags: ['Go', 'TCP', 'Goroutines', 'Channels'],
    overview: 'Users connect with the standard Netcat client, enter a name, and choose a room. They see earlier messages from that room in the current server run, followed by live messages and join or leave notices.',
    problemStatement: 'TCP supplies a stream of bytes per connection. It does not supply usernames, room membership, message boundaries, or a history for the next person who joins.',
    architecture: [
      'The listener uses a buffered channel with ten slots to limit active connection handlers across both rooms.',
      'Each admitted client has a goroutine that reads lines and submits messages with the sender and room to a shared Go channel.',
      'The dispatcher timestamps each message, records it in the room transcript, and forwards it to the other members of that room.'
    ],
    techStack: [
      { name: 'Go', purpose: 'Accept TCP connections and read each terminal session independently.' },
      { name: 'TCP', purpose: 'Let a standard Netcat client participate without a browser or custom client.' },
      { name: 'Channels', purpose: 'Limit active handlers and pass room-tagged messages to the dispatcher.' }
    ],
    engineeringDecisions: [{
      decision: 'Read per connection, deliver per room',
      why: 'A handler can wait for its own user to type. The dispatcher handles recipient selection and transcript writes in one place.',
      alternative: 'Have every connection handler write to peer connections and room transcripts directly.'
    }],
    challenges: [{
      challenge: 'Catch a newcomer up without mixing the two conversations',
      solution: 'Replay the selected room’s transcript for the current run, then deliver live messages scoped to that same room.'
    }],
    keyLearnings: ['A connection identifies a socket, not a conversation. Carrying the room with each line keeps both delivery and history scoped correctly.']
  },
  {
    id: 'forum',
    github: 'https://github.com/saidxp/forum',
    title: 'Forum — Go Templates',
    subtitle: 'A server-rendered discussion forum',
    category: 'Go Web Development',
    topics: ['backend', 'fullstack'],
    tier: 2,
    featured: false,
    problem: 'Guests need to read discussions, while members need to publish, reply, and find the posts they wrote or liked.',
    solution: 'Go handlers query SQLite and pass the results to HTML templates. The browser receives a finished page without a separate frontend application.',
    tags: ['Go', 'HTML Templates', 'SQLite'],
    overview: 'Readers can filter the feed by category and open any post to read its discussion. Signing in adds actions for comments and reactions.',
    problemStatement: 'The same feed URL serves guests and members. Which posts to fetch depends on the selected filter, and which actions to show depends on the visitor.',
    architecture: [
      'The HTTP handler reads the filter and page number from the URL and the current user from the request context.',
      'SQLite returns a page of matching posts. Go executes the feed template with those posts and the visitor’s sign-in state.',
      'Posting, commenting, and reacting go through routes that require a signed-in user.'
    ],
    techStack: [
      { name: 'Go', purpose: 'Route HTTP requests, handle form submissions, and identify the current member.' },
      { name: 'html/template', purpose: 'Render the feed and individual discussions into HTML on the server.' },
      { name: 'SQLite', purpose: 'Store posts, categories, comments, and reactions and query them for each view.' }
    ],
    engineeringDecisions: [{
      decision: 'Render the page where the data is loaded',
      why: 'The same request can select the posts, check who is viewing them, and return readable HTML.',
      alternative: 'Return JSON and build the feed in a separate JavaScript client.'
    }],
    challenges: [{
      challenge: 'Keep a reader in the selected category when they move to the next page',
      solution: 'Count posts for the active filter and preserve that filter in the previous and next links.'
    }],
    keyLearnings: ['Keeping the filter and page in the URL makes a discussion view bookmarkable without storing navigation state in the browser.']
  },
  {
    id: 'graphql',
    github: 'https://github.com/saidxp/graphql',
    title: 'GraphQL Profile Dashboard',
    subtitle: 'A visual progress report for Zone01 Oujda students',
    category: 'Frontend & Data Visualization',
    topics: ['frontend'],
    tier: 2,
    featured: false,
    problem: 'A student’s level, skill records, and peer-audit results are stored separately. Raw transaction lists make that progress hard to read.',
    solution: 'A JavaScript client queries the Zone01 Oujda GraphQL API and turns the signed-in student’s data into a profile with SVG skill bars and an audit chart.',
    tags: ['GraphQL', 'JavaScript', 'SVG', 'JWT'],
    overview: 'Students sign in with their Zone01 account to see their module level, compare skills, and read the breakdown of successful and failed peer audits.',
    problemStatement: 'A profile needs one value per skill, but the API can return several transactions for the same skill. The audit chart needs counts rather than individual audit records.',
    architecture: [
      'The browser signs in with Zone01 and sends the returned token as a bearer token when requesting the profile.',
      'One GraphQL operation uses aliases for the profile, module level, skill transactions, and audit aggregates.',
      'JavaScript keeps the highest recorded value for each skill, sorts the bars, and draws the audit breakdown from the returned counts.'
    ],
    techStack: [
      { name: 'GraphQL', purpose: 'Fetch the profile fields, filter transactions, and request audit counts from the existing Zone01 API.' },
      { name: 'JavaScript', purpose: 'Request the signed-in profile and prepare the values displayed in each chart.' },
      { name: 'SVG', purpose: 'Draw skill bars and the audit outcome chart directly in the browser.' }
    ],
    engineeringDecisions: [{
      decision: 'Ask the API for audit counts, not every audit record',
      why: 'The chart needs two totals. GraphQL aggregates return those counts in the same operation as the rest of the profile.',
      alternative: 'Download the audit records and count each outcome in the browser.'
    }],
    challenges: [{
      challenge: 'Avoid drawing several bars for a skill with repeated transactions',
      solution: 'Group transactions by skill type and keep the highest amount before sorting and drawing the bars.'
    }],
    keyLearnings: ['The chart determines the data to request: two counts for audit outcomes, but grouped transaction values for skill bars.']
  }
];

export const PROJECTS: Project[] = [
  ...PORTFOLIO_PROJECTS,
  {
    id: 'insurance-system',
    title: 'Insurance Policy & Claim Management System',
    subtitle: 'Enterprise Backend REST API & Workflow Engine',
    category: 'Enterprise Backend',
    year: '2026',
    tier: 1,
    featured: true,

    metrics: [
      { label: 'REST API Endpoints', value: '~60 Endpoints', detail: '13 controllers · RBAC' },
      { label: 'Entities & Tables', value: '16 Entities', detail: '17 normalized tables' },
      { label: 'Authorization Tiers', value: '3 Roles', detail: 'Customer · Agent · Admin' },
      { label: 'Security Controls', value: 'JWT + Rate Limiting', detail: 'Refresh tokens & RBAC' }
    ],

    problem: 'Standard academic projects usually stop at simple CRUD without modeling real enterprise lifecycle complexities like role hierarchies, multi-state claim processing, rate limiting, and payment idempotency.',
    solution: 'Architected a full-stack insurance platform with ~60 REST endpoints, 16 entities, 17 tables, 13 controllers, and 3 role-based access levels. Enforced stateless JWT authentication, RBAC, refresh-token security, rate limiting, and protected application workflows.',
    tags: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JPA / Hibernate', 'SQL Server', 'JWT', 'Rate Limiting', 'Docker', 'Swagger'],

    overview: 'A production-inspired insurance platform that enables customers to purchase policies, pay premiums, and raise claims, while allowing staff/agents to verify documentation and admins to execute final settlement decisions through a secure role-based workflow. Built with layered architecture, centralized exception handling, and full Swagger/OpenAPI documentation.',
    problemStatement: 'In the insurance domain, business workflows are non-linear and security-sensitive. A customer must not approve their own claim; an agent cannot settle payments; and policies cannot transition to active status before verified premium settlement. This project tackles those exact constraints using strict DTO boundaries, declarative transaction boundaries, and state-machine transitions.',

    architecture: [
      'Client Layer (REST Client / Swagger UI / Web SPA)',
      'Security Filter Chain (JWT Authentication & Role Authorization)',
      'Controller Boundary (DTO Ingestion, Input Sanitization & RFC 7807 Error Handling)',
      'Service Layer (Claim State Machine, Payment Idempotency, Policy Lifecycle Logic)',
      'Repository Layer (Spring Data JPA with Custom Queries & Pagination)',
      'ORM Layer (Hibernate with Lazy Loading & Optimistic Locking)',
      'Relational Database (SQL Server with Foreign Keys & B-Tree Indexes)'
    ],

    architectureLayers: [
      {
        id: 'client',
        name: 'Client Interface & API Consumer',
        badge: 'Layer 01 · Ingress',
        description: 'Single-page web applications, external systems, and Swagger/OpenAPI interactive client tooling dispatching HTTPS JSON payloads.',
        tech: 'HTTPS / JSON / OpenAPI 3.0',
        role: 'Client Gateway',
        keyResponsibilities: [
          'Transmits Bearer JWT tokens in Authorization headers',
          'Supplies UUID idempotency keys on payment submissions',
          'Consumes standardized RFC 7807 problem details error responses'
        ]
      },
      {
        id: 'security',
        name: 'Spring Security Filter Chain & JWT Gateway',
        badge: 'Layer 02 · Security Gate',
        description: 'Stateless authentication filter validating cryptographic JWT signatures, expiry stamps, and claims before requests reach controller handlers.',
        tech: 'Spring Security 6 / OncePerRequestFilter / HMAC-SHA256',
        role: 'Authentication & RBAC',
        keyResponsibilities: [
          'Intercepts request and extracts Bearer JWT token from header',
          'Validates token integrity and populates SecurityContextHolder',
          'Enforces pre-authorization annotations (@PreAuthorize("hasRole(\'ADMIN\')"))'
        ]
      },
      {
        id: 'controller',
        name: 'Controller Boundary & DTO Ingestion',
        badge: 'Layer 03 · Boundary',
        description: 'Strict REST controllers accepting immutable record DTOs, validating constraints via Jakarta Validation, and masking internal database entities.',
        tech: 'Spring MVC / Jakarta Bean Validation (@Valid)',
        role: 'Contract Enforcement',
        keyResponsibilities: [
          'Prevents mass-assignment vulnerabilities with typed request DTOs',
          'Centralized GlobalExceptionHandler for predictable error envelopes',
          'URI versioning and clean HTTP response code mappings (201, 200, 400, 403)'
        ]
      },
      {
        id: 'service',
        name: 'Domain Service Engine & State Machine',
        badge: 'Layer 04 · Business Logic',
        description: 'Encapsulates business invariants, claim state transitions, payment verification rules, and transactional consistency boundaries.',
        tech: 'Spring Framework @Transactional / Finite State Machine',
        role: 'Core Engine',
        keyResponsibilities: [
          'Executes 6-stage claim state transition checks against actor role',
          'Atomic multi-table orchestrations with automatic rollback on runtime error',
          'Payment reference idempotency verification to block duplicate billing'
        ]
      },
      {
        id: 'repository',
        name: 'Data Access & ORM Persistence',
        badge: 'Layer 05 · Persistence',
        description: 'Spring Data JPA repositories providing type-safe query execution, dynamic pagination, and lazy relationship loading.',
        tech: 'Spring Data JPA / Hibernate 6 / JPQL',
        role: 'Data Access',
        keyResponsibilities: [
          'Paginated cursor retrieval for high-volume claim and policy queries',
          'Optimistic locking (@Version) for concurrent claim status updates',
          'N+1 query avoidance through explicit JOIN FETCH patterns'
        ]
      },
      {
        id: 'database',
        name: 'Relational Database Engine (SQL Server)',
        badge: 'Layer 06 · Storage',
        description: 'ACID-compliant relational store with foreign key enforcement, custom check constraints, and composite indexing strategies.',
        tech: 'Microsoft SQL Server / B-Tree Indexes / Foreign Keys',
        role: 'Source of Truth',
        keyResponsibilities: [
          'Strict referential integrity preventing orphaned claim or policy records',
          'Composite index on (customer_id, status) for sub-20ms lookup latency',
          'Audit trail timestamps on all mutation events'
        ]
      }
    ],

    stateMachine: {
      nodes: [
        { id: 'draft', name: '01 / DRAFT', role: 'Customer', desc: 'Customer initiates claim & attaches damage details', badgeClass: 'badge-customer' },
        { id: 'submitted', name: '02 / SUBMITTED', role: 'Customer', desc: 'Claim locked from client edits; queued for review', badgeClass: 'badge-customer' },
        { id: 'under_review', name: '03 / UNDER REVIEW', role: 'Staff / Agent', desc: 'Agent inspects documents & policy coverage', badgeClass: 'badge-agent' },
        { id: 'recommended', name: '04 / RECOMMENDED', role: 'Staff / Agent', desc: 'Agent submits recommendation & estimated payout', badgeClass: 'badge-agent' },
        { id: 'approved', name: '05 / APPROVED / REJECTED', role: 'Admin', desc: 'Admin executes final decision & authorizes payout', badgeClass: 'badge-admin' },
        { id: 'settled', name: '06 / SETTLED', role: 'System', desc: 'Payment simulated & policy ledger updated', badgeClass: 'badge-system' }
      ],
      transitions: [
        { from: '01 / DRAFT', to: '02 / SUBMITTED', action: 'Submit Claim', actor: 'Customer', guard: 'Valid Policy Active' },
        { from: '02 / SUBMITTED', to: '03 / UNDER REVIEW', action: 'Claim Assignment', actor: 'Staff / Agent', guard: 'Document Attached' },
        { from: '03 / UNDER REVIEW', to: '04 / RECOMMENDED', action: 'Assess Coverage', actor: 'Staff / Agent', guard: 'Surveyor Report OK' },
        { from: '04 / RECOMMENDED', to: '05 / APPROVED', action: 'Final Approval', actor: 'Admin', guard: 'Within Claim Limit' },
        { from: '05 / APPROVED', to: '06 / SETTLED', action: 'Disburse Payout', actor: 'System Engine', guard: 'Ledger Reconciled' }
      ]
    },

    requestLifecycle: [
      { step: '01', title: 'HTTP Request Ingress', layer: 'Client -> Network', method: 'POST /api/v1/claims', detail: 'Client sends Bearer token + JSON payload with idempotency UUID' },
      { step: '02', title: 'JWT Authentication', layer: 'Security Filter Chain', detail: 'Token signature verified, username & role permissions parsed into SecurityContext' },
      { step: '03', title: 'DTO Validation', layer: 'Controller Boundary', detail: 'Jakarta @Valid asserts non-null policyId, valid incidentDate, and positive claimAmount' },
      { step: '04', title: 'FSM Transition Guard', layer: 'Service State Machine', detail: 'Service checks if current claim status allows the requested transition for the authenticated role' },
      { step: '05', title: 'Transactional DB Commit', layer: 'JPA & SQL Server', detail: 'Claim state, audit history, and policy balance updated atomically inside @Transactional boundary' },
      { step: '06', title: 'Standardized Response', layer: 'Response Pipeline', detail: 'Returns 201 Created with updated claim representation & HATEOAS state transitions' }
    ],

    techStack: [
      { name: 'Java 17', purpose: 'Primary language — strong type safety, records, and enterprise ecosystem' },
      { name: 'Spring Boot 3', purpose: 'Core REST framework — dependency injection, auto-configuration' },
      { name: 'Spring Security', purpose: 'Stateless JWT filter chain and method-level RBAC' },
      { name: 'Hibernate / JPA', purpose: 'ORM mapping, query optimization, relationship management' },
      { name: 'SQL Server', purpose: 'ACID-compliant relational database with complex joins and indexes' },
      { name: 'JWT (JSON Web Tokens)', purpose: 'Stateless authentication with claims and refresh token rotation' },
      { name: 'Docker', purpose: 'Containerized environment for reproducible deployment' },
      { name: 'Swagger / OpenAPI 3', purpose: 'Interactive API documentation for all 35+ endpoints' }
    ],

    engineeringDecisions: [
      {
        decision: 'State Machine Pattern for Claim Processing',
        why: 'Claims transition through Draft → Submitted → Under Review → Recommended → Approved/Rejected → Settled. Encapsulating this in a state machine prevents invalid state jumps that occurred with scattered if/else checks.',
        alternative: 'Boolean status flags in controllers — rejected due to high bug frequency and inability to enforce audit transitions.'
      },
      {
        decision: 'Stateless JWT with Token Rotation over Server Sessions',
        why: 'Stateless tokens eliminate server-side session memory and sticky routing requirements. Short 15-minute access tokens paired with refresh tokens maintain security.',
        alternative: 'Sticky HTTP Sessions — rejected because it limits horizontal scalability and complicates API client integrations.'
      },
      {
        decision: 'Layered Architecture (Controller → Service → Repository)',
        why: 'Standard enterprise mental model. Ensures that business logic is completely isolated from HTTP concerns and database drivers, enabling pure unit testing.',
        alternative: 'Hexagonal Architecture — considered but rejected as unnecessary overhead for a single backend service.'
      },
      {
        decision: 'SQL Server with Foreign Key Enforcement',
        why: 'Financial systems require strict referential integrity. Stored relational schemas prevent orphaned claims and invalid policy references.',
        alternative: 'Document Database (MongoDB) — rejected because relational joins and ACID constraints are critical in insurance policy lifecycles.'
      }
    ],

    challenges: [
      {
        challenge: 'Duplicate Premium Payments',
        solution: 'Implemented client-side idempotency keys alongside database unique constraints on payment reference numbers to prevent duplicate billing.'
      },
      {
        challenge: 'Claim State Bypass Vulnerabilities',
        solution: 'Enforced state transition rules at the service layer: only staff can move to Recommended, only admin can trigger Approve/Reject, and Customer cannot modify under-review claims.'
      },
      {
        challenge: 'High Query Latency on Policy Lists',
        solution: 'Applied composite indexing on (customer_id, status) and enforced cursor/page-based pagination across all collection endpoints.'
      },
      {
        challenge: 'Atomic Multi-Step Transactions',
        solution: 'Annotated critical operations (e.g. policy purchase + payment verification + notification dispatch) with @Transactional with rollback-on-error rules.'
      }
    ],

    failureStory: 'During initial testing, I handled claim status changes with ad-hoc conditionals across four different controllers. When adding the "Agent Review" role, edge cases allowed claims to jump directly from Draft to Settled. I tore down the implementation and rebuilt it using a strict State Machine with declarative event transitions. The experience taught me that domain workflows should always be modeled explicitly before writing controller routes.',

    keyLearnings: [
      'Layered architectures must have one-way data flow: Controllers should never touch Repositories directly.',
      'DTOs at API boundaries prevent over-posting and protect internal database schema from client exposure.',
      'Stateless tokens work best when coupled with proactive refresh token rotation.'
    ],

    github: 'https://github.com/Gurry-12/insurance-policy-claim-capstone-project',
    live: 'https://insurance-policy-claim-capstone-project-5jrm6fgws.vercel.app/'
  },

  {
    id: 'book-management',
    title: 'Online Book Management System',
    subtitle: 'Full-Stack Library Platform with Concurrency Protection',
    category: 'Full-Stack Web System',
    year: '2024',
    tier: 1,
    featured: true,

    problem: 'Libraries struggle with manual inventory records and race conditions where multiple users simultaneously borrow the last copy of a high-demand book.',
    solution: 'Built a full-stack library management system with ASP.NET Core 8 MVC, implementing repository pattern abstractions, automated overdue fine calculation, and row-level concurrency protection.',
    tags: ['ASP.NET Core 8', 'C#', 'SQL Server', 'Entity Framework Core', 'Bootstrap 5', 'MVC'],

    overview: 'An enterprise library management platform with role-based authorization (Admin vs Member), book inventory tracking, borrow/return history, and automated overdue fine calculation with configurable grace periods.',
    problemStatement: 'Concurrent borrowing is a classic database race condition: two transactions read availableCopies = 1, and both commit availableCopies = 0, causing inventory discrepancy. This project solves this using database locking and repository abstractions.',

    architecture: [
      'Razor Views (Typed UI Models & Tag Helpers)',
      'MVC Controller Layer (Routing, Session & Model Binding)',
      'Service Layer (Fine Calculation & Borrowing Rules)',
      'Repository Layer (Generic & Custom EF Core Repositories)',
      'Entity Framework Core (Code-First Migrations & LINQ Queries)',
      'SQL Server Database (Foreign Keys, Indexes & Row Locks)'
    ],

    techStack: [
      { name: 'ASP.NET Core 8', purpose: 'High-performance backend MVC framework' },
      { name: 'C#', purpose: 'Strongly-typed object-oriented language with async/await patterns' },
      { name: 'Entity Framework Core', purpose: 'ORM with migrations, change tracking, and LINQ' },
      { name: 'SQL Server', purpose: 'Relational data store with ACID transaction guarantees' },
      { name: 'Bootstrap 5', purpose: 'Responsive interface layout for desktop and tablet' }
    ],

    engineeringDecisions: [
      {
        decision: 'Repository Pattern over Direct DbContext Injection',
        why: 'Decoupled data access from controllers, allowing unit testing with in-memory providers without needing a live SQL Server instance.',
        alternative: 'Direct DbContext injection — rejected because it tightly couples business workflows to EF Core implementation details.'
      },
      {
        decision: 'Fine Calculation in Service Layer rather than DB Triggers',
        why: 'Business logic belongs in version-controlled application code with unit tests, not hidden in database triggers.',
        alternative: 'SQL Triggers — rejected due to poor debugging visibility and coupling to database engine.'
      }
    ],

    challenges: [
      {
        challenge: 'Concurrent Inventory Checkout Race Conditions',
        solution: 'Implemented pessimistic row-level locking during checkout to serialize inventory decrement operations.'
      },
      {
        challenge: 'Dynamic Overdue Fine Computation',
        solution: 'Created a configurable holiday calendar and business day calculation engine in the service layer.'
      }
    ],

    failureStory: 'Early in testing, running 20 concurrent borrowing requests resulted in inventory counts dropping to negative numbers (-3). Optimistic concurrency failed because the retry storms caused excessive aborts. Switching to explicit row locking resolved the anomaly completely.',

    keyLearnings: [
      'Concurrency control must be designed for write-heavy hotspots, not added as an afterthought.',
      'Unit testing data access layers is significantly easier when using clean repository abstractions.'
    ],

    github: 'https://github.com/Gurry-12/OnlineBookManagementSystem'
  },

  {
    id: 'disaster-dashboard',
    title: 'Disaster Response Coordinator Dashboard',
    subtitle: 'Real-Time Emergency Management & Reactive Streams',
    category: 'Frontend & Reactive Systems',
    year: '2025',
    tier: 1,
    featured: true,

    problem: 'Emergency teams in low-bandwidth field situations need responsive, real-time alert aggregation without heavy page refreshes or sluggish charts.',
    solution: 'Developed an Angular 18 reactive dashboard utilizing RxJS BehaviorSubjects for simulated live data feeds and optimized Chart.js visualization tuned for mobile field devices.',
    tags: ['Angular 18', 'TypeScript', 'RxJS', 'Chart.js', 'Signals', 'CSS Custom Properties'],

    overview: 'Emergency management web application for coordinating disaster response efforts. Features real-time incident feeds, resource allocation tracking, mobile-first responsive layout, and client-side stream coordination.',
    problemStatement: 'Field operators often use lower-spec mobile devices on spotty connections. Heavy SPA frameworks with unoptimized canvas charting create severe memory pressure and frame drops.',

    architecture: [
      'Angular Standalone Components (Tree-shakable structure)',
      'RxJS State Services (BehaviorSubjects & Event Streams)',
      'Chart.js Engine (Canvas-based data visualization)',
      'CSS Custom Properties Design System (High-contrast dark theme)'
    ],

    techStack: [
      { name: 'Angular 18', purpose: 'Standalone component architecture with Signals' },
      { name: 'TypeScript', purpose: 'Strict type safety across event feeds and DTOs' },
      { name: 'RxJS', purpose: 'Reactive streams, operators, and state multicasting' },
      { name: 'Chart.js', purpose: 'Optimized chart rendering with custom decimation' }
    ],

    engineeringDecisions: [
      {
        decision: 'RxJS BehaviorSubjects over Interval HTTP Polling',
        why: 'BehaviorSubjects multicast state to multiple UI components simultaneously without duplicate network calls.',
        alternative: 'Periodic polling — rejected due to wasted bandwidth on unchanged metrics.'
      },
      {
        decision: 'Canvas Charting with Downsampling over SVG DOM Nodes',
        why: 'Canvas maintains consistent memory footprint when plotting 1,000+ points compared to thousands of heavy SVG elements.',
        alternative: 'SVG (D3.js) — rejected due to DOM bloat on low-power mobile devices.'
      }
    ],

    challenges: [
      {
        challenge: 'Mobile Canvas Lag with Large Datasets',
        solution: 'Applied LTTB downsampling algorithm and tuned canvas pixel ratio thresholds on mobile viewports.'
      },
      {
        challenge: 'UI Stutter during Rapid Event Ingestion',
        solution: 'Applied debounceTime() and distinctUntilChanged() operators to batch incident update events.'
      }
    ],

    failureStory: 'Testing the charts on desktop was buttery smooth, but loading on an Android test device produced severe 2-second UI freezes. The root cause was unbounded canvas redraws on every single event. Throttling renders with requestAnimationFrame and data decimation restored 60fps performance.',

    keyLearnings: [
      'Always profile mobile performance on real physical devices rather than desktop emulators.',
      'RxJS stream composition prevents UI components from tightly coupling to data sources.'
    ],

    github: 'https://github.com/Gurry-12/Disaster-Ready-UI',
  },

  {
    id: 'department-expense-approval',
    title: 'Department Expense Approval System',
    subtitle: 'Employee Expense Workflow, Approval Queues & Budget Tracking',
    category: 'Enterprise Backend',
    year: '2026',
    tier: 2,
    featured: true,

    problem: 'Managing departmental expense requests across employee, manager, and finance review tiers often results in un-audited budget overruns and approval deadlocks.',
    solution: 'Designed an employee expense workflow spanning submission, finance review, approval, and department budget tracking. Collaborated with engineering teams and presented the solution to 15+ stakeholders, covering role-based workflows, review queues, budget tracking, analytics dashboards, and CSV financial reporting.',
    tags: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JPA / Hibernate', 'SQL Server', 'RBAC', 'Budget Tracking', 'CSV Financial Reporting'],

    overview: 'An enterprise expense management service that routes reimbursement requests through role-based approval tiers, validates departmental budget ceilings, and records tamper-evident audit trails and CSV financial reporting.',
    problemStatement: 'Threshold-based approval routing requires strict state validation to ensure no claim is disbursed without passing all intermediate approval thresholds.',

    architecture: [
      'REST Controller Tier (Request Validation & DTO Transformation)',
      'Authorization Boundary (Department & Role Scoped Permissions)',
      'Approval Workflow Engine (Stateful routing & review queues)',
      'Budget Tracking & Analytics (Real-time department budget calculation & CSV export)'
    ],

    techStack: [
      { name: 'Java 17', purpose: 'Core language' },
      { name: 'Spring Boot 3', purpose: 'REST framework' },
      { name: 'JPA / Hibernate', purpose: 'Entity relationships & audit logs' },
      { name: 'SQL Server', purpose: 'ACID storage & relational integrity' }
    ],

    engineeringDecisions: [
      {
        decision: 'Role-Based Review Queues and Budget Ceilings',
        why: 'Enforces clear separation between employee submission, department manager verification, and finance disbursement.',
        alternative: 'Single approval step — rejected due to lack of budget governance.'
      }
    ],

    challenges: [
      {
        challenge: 'Circular Approval Deadlocks & Budget Tracking',
        solution: 'Implemented hierarchy validation during user assignment and atomic budget balance deduction during final finance review.'
      }
    ],

    failureStory: 'Early implementation allowed managers to approve their own expense submissions. The fix required strict security rules: `principal.id != expense.requesterId` enforced at the method security level via `@PreAuthorize`.',

    keyLearnings: [
      'Never rely on UI assumptions for financial workflows; enforce all multi-party constraints on the server.'
    ],

    github: 'https://github.com/Gurry-12/department-expence-approval-system'
  },

  {
    id: 'sentiment-analyzer',
    title: 'Sentiment Analyzer – Python',
    subtitle: 'Machine Learning NLP Classifier & Real-Time Flask Web Engine',
    category: 'Machine Learning & Python',
    year: '2025',
    tier: 2,
    featured: true,

    problem: 'Classifying user sentiments across large-scale textual feedback requires an accurate machine learning pipeline with fast inference and an accessible interface.',
    solution: 'Created a machine-learning sentiment analysis application classifying text as positive, negative, or neutral. Utilized NLP preprocessing, model training, and evaluation to develop the classification pipeline, with a Flask-based web interface for real-time sentiment prediction.',
    tags: ['Python', 'Machine Learning', 'NLP', 'Flask', 'Scikit-Learn', 'REST API'],

    overview: 'An end-to-end NLP classification pipeline that ingests text inputs, cleans and vectorizes tokens, and predicts sentiment category with real-time confidence scores through a Flask web application.',
    problemStatement: 'Unstructured natural language contains irregularities and varying syntactic patterns. Building a dependable sentiment tool requires robust preprocessing, evaluation metrics, and low-latency API serving.',

    architecture: [
      'NLP Preprocessing Pipeline (Text Cleaning, Tokenization, Stopwords Removal)',
      'Feature Vectorization Tier (TF-IDF Vectorizer / N-gram features)',
      'Model Training & Evaluation (Supervised Classifier Evaluation with Precision/Recall)',
      'Flask Web Layer (Real-time Prediction REST API & Interactive UI)'
    ],

    techStack: [
      { name: 'Python', purpose: 'Core language for ML modeling, NLP, and web server' },
      { name: 'NLP & Scikit-Learn', purpose: 'Text processing, feature extraction, and classifier training' },
      { name: 'Flask', purpose: 'Lightweight web framework for real-time model inference' }
    ],

    engineeringDecisions: [
      {
        decision: 'TF-IDF with Logistic Regression / Naive Bayes Classifier',
        why: 'Delivers fast inference speeds (<20ms) and strong baseline accuracy without the memory footprint of heavy transformer models for lightweight web serving.',
        alternative: 'Heavy deep learning architectures — rejected for simple single-instance hosting constraints.'
      }
    ],

    challenges: [
      {
        challenge: 'Handling Slang, Negations, and Text Noise',
        solution: 'Built custom NLP cleaning rules that preserve negation tokens (e.g. "not good") while stripping punctuation and uninformative stopwords.'
      }
    ],

    failureStory: 'Initial tokenization stripped apostrophes blindly, converting "don\'t like" to "dont like" and dropping "dont" as an unknown token, causing negative reviews to be misclassified as positive. Refining the regex tokenizer preserved negation markers.',

    keyLearnings: [
      'Feature engineering and cleaning in NLP directly dictate downstream model accuracy more than complex hyperparameter tuning.'
    ],

    github: 'https://github.com/Gurry-12/Sentiment-Analyzer'
  }
];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find(p => p.id === id);
}

export function getTier1Projects(): Project[] {
  return PROJECTS.filter(p => p.tier === 1);
}

export function getTier2Projects(): Project[] {
  return PROJECTS.filter(p => p.tier === 2);
}

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter(p => p.featured);
}
