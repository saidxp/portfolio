import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PROJECTS, Project } from '../../data/projects';
import { TechIconComponent } from '../../visuals/technology-icon.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, TechIconComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  featuredProject: Project | null = null;
  supportingProject: Project | null = null;

  currentFocus: string[] = [
    'Full-Stack Web Development',
    'Java & Spring Boot',
    'Angular & TypeScript',
    'REST APIs & WebSockets',
    'Linux & Debian Environments',
    'Networking, SSH & Nginx',
    'Virtualization with Vagrant & VirtualBox',
    'Docker & Infrastructure Automation'
  ];

  ngOnInit(): void {
    this.featuredProject = PROJECTS.find(p => p.id === 'go-nextjs-social-network') || null;
    this.supportingProject = PROJECTS.find(p => p.id === 'java-angular-blog') || null;
  }
}
