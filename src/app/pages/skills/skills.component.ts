import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TechIconComponent } from '../../visuals/technology-icon.component';

interface SkillGroup {
  category: string;
  description: string;
  items: { name: string; note?: string }[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, RouterModule, TechIconComponent],
  templateUrl: './skills.component.html'
})
export class SkillsComponent {
  skillGroups: SkillGroup[] = [
    {
      category: 'LANGUAGES',
      description: 'Languages I have written production-style code in across backend, systems, and frontend work.',
      items: [
        { name: 'Go', note: 'HTTP servers, TCP chat, goroutines, channels — Forum, Net-Cat, Social Network' },
        { name: 'JavaScript', note: 'Browser SPAs, WebSocket clients, a custom virtual DOM framework' },
        { name: 'TypeScript', note: 'This portfolio — strict types, standalone Angular components' },
        { name: 'Java 17', note: 'Spring Boot REST APIs, JPA repositories, JWT auth — 01-Blog' },
        { name: 'C', note: 'Memory layout, pointers, and algorithmic foundations' },
        { name: 'Rust', note: '0-Shell — process spawning, stdin/stdout piping, builtins' }
      ]
    },
    {
      category: 'BACKEND & NETWORKING',
      description: 'How I build services that talk to browsers, terminals, and each other.',
      items: [
        { name: 'Go net/http', note: 'REST endpoints, static file servers, cookie sessions — Forum, Real-Time Forum' },
        { name: 'WebSockets', note: 'Live chat delivery and in-game state broadcast — Real-Time Forum, Bomberman DOM' },
        { name: 'TCP Sockets', note: 'Net-Cat — one goroutine per client, room-scoped message dispatch' },
        { name: 'Goroutines & Channels', note: 'Lightweight concurrency bounded by a buffered admission channel' },
        { name: 'REST API Design', note: 'Resource-oriented routes, DTO boundaries, status semantics' },
        { name: 'Session & JWT Auth', note: 'Cookie-backed forum sessions; JWT filters in Spring Security' }
      ]
    },
    {
      category: 'JAVA & SPRING',
      description: 'How I built the 01-Blog backend, from handling a request to saving a post and notifying a reader.',
      items: [
        { name: 'Spring Boot', note: 'Package the API as a runnable JAR and configure it with application properties.' },
        { name: 'Spring Core', note: 'Use constructor injection to give services their repositories and notification publishers.' },
        { name: 'Spring MVC', note: 'Handle login and registration in REST controllers; validate incoming requests with Jakarta Bean Validation.' },
        { name: 'Spring Security', note: 'Authenticate requests with JWTs and restrict moderation actions to admins.' },
        { name: 'Spring Data JPA', note: 'Page through posts from followed authors with a JPQL query; group related writes with @Transactional.' },
        { name: 'Spring WebSocket', note: 'Send live notifications to individual users over STOMP queues.' },
        { name: 'Spring Boot Test', note: 'Use @SpringBootTest to check that the application context loads.' },
        { name: 'Apache Tomcat', note: 'Serve the API with the servlet container embedded in Spring Boot, without a separate server installation.' }
      ]
    },
    {
      category: 'FRONTEND',
      description: 'What I use to turn backend data into a browser interface.',
      items: [
        { name: 'React', note: 'Use hooks and Context to share sign-in state and update chat messages in Social Network.' },
        { name: 'Next.js', note: 'Use the App Router for profiles, group pages, and chat in Social Network.' },
        { name: 'Angular', note: 'Standalone components, lazy routes, typed data models — this portfolio, 01-Blog' },
        { name: 'Go html/template', note: 'Server-rendered HTML from SQLite rows — Forum' },
        { name: 'Vanilla JavaScript', note: 'SPA routing, chat clients, and a game loop — Real-Time Forum, Make Your Game' },
        { name: 'Custom Virtual DOM', note: 'useState/useEffect-style hooks, diffing, microtask scheduling — Mini Framework' },
        { name: 'Canvas & Game Loop', note: 'requestAnimationFrame-driven movement, collisions, and enemies — Make Your Game' }
      ]
    },
    {
      category: 'DATABASES',
      description: 'How I store application data and keep database schemas in sync with the code.',
      items: [
        { name: 'Hibernate / JPA', note: 'Map posts and their authors to PostgreSQL tables in 01-Blog.' },
        { name: 'Flyway', note: 'Version the 01-Blog schema with SQL migrations so each environment applies the same changes in order.' },
        { name: 'SQLite', note: 'Embedded storage for Forum, Real-Time Forum, and Net-Cat transcripts' },
        { name: 'PostgreSQL', note: 'Relational schema, constraints, and migrations — 01-Blog' },
        { name: 'SQL Query Design', note: 'Paginated chat history, ownership checks, and join-based feeds' }
      ]
    },
    {
      category: 'SYSTEMS & INFRASTRUCTURE',
      description: 'Hands-on lab work from my Debian and networking chapters.',
      items: [
        { name: 'Linux / Debian', note: 'Users, permissions, LVM, PAM, and SSH key-based access' },
        { name: 'Networking', note: 'TCP/IP, DHCP, DNS, routing, NAT, and firewall policy in a two-subnet lab' },
        { name: 'Bastion Access', note: 'ProxyJump chaining to reach private hosts securely' },
        { name: 'Nginx', note: 'Reverse proxying services behind a single entry point' },
        { name: 'Docker', note: 'Composing multi-service local environments — Social Network' },
        { name: 'Vagrant / VirtualBox', note: 'Reproducible VMs for systems practice' }
      ]
    },
    {
      category: 'TOOLS & PRACTICE',
      description: 'Day-to-day tooling and how I verify my own work.',
      items: [
        { name: 'Git & GitHub', note: 'Feature branching and committed project history across 14 repositories' },
        { name: 'Make', note: 'Build targets for Go projects — Real-Time Forum, Forum' },
        { name: 'Node.js / npm', note: 'WebSocket servers, bundling, and dependency management' },
        { name: 'Netcat', note: 'Manual TCP probing and the basis of the Net-Cat chat server' },
        { name: 'Testing by Hand', note: 'Two-account chat checks, terminal clients, and browser verification' }
      ]
    },
    {
      category: 'CURRENT FOCUS',
      description: 'What I am actively deepening as I apply for software engineering roles.',
      items: [
        { name: 'AWS', note: 'Studying EC2 for compute, S3 for object storage, RDS for managed databases, and IAM for access control.' },
        { name: 'Concurrent Go Services', note: 'Goroutine scheduling, channel coordination, and bounded admission' },
        { name: 'Distributed Architecture', note: 'Service boundaries, shared nothing, and request lifecycle — Social Network' },
        { name: 'Algorithms in C', note: 'Pathfinding and graph problems — Lem-in' }
      ]
    }
  ];
}
