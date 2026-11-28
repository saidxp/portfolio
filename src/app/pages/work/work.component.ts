import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PORTFOLIO_PROJECTS, ProjectTopic } from '../../data/projects';
import { TechIconComponent } from '../../visuals/technology-icon.component';

type ProjectFilter = 'all' | ProjectTopic;

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [CommonModule, RouterModule, TechIconComponent],
  templateUrl: './work.component.html'
})
export class WorkComponent {
  readonly allProjects = PORTFOLIO_PROJECTS;
  filteredProjects = this.allProjects;
  selectedCategory: ProjectFilter = 'all';

  readonly categories: { id: ProjectFilter; label: string }[] = [
    { id: 'all', label: 'All Projects' },
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'realtime', label: 'Real-Time' },
    { id: 'systems', label: 'Systems & Infrastructure' }
  ];

  setCategory(categoryId: ProjectFilter): void {
    this.selectedCategory = categoryId;
    this.filteredProjects = categoryId === 'all'
      ? this.allProjects
      : this.allProjects.filter(project => project.topics.includes(categoryId));
  }
}
