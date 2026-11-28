import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Said Oubaaisse — Go Backend Developer'
  },
  {
    path: 'projects',
    loadComponent: () => import('./pages/work/work.component').then(m => m.WorkComponent),
    title: 'Projects — Said Oubaaisse'
  },
  {
    path: 'projects/:id',
    loadComponent: () => import('./pages/project-detail/project-detail.component').then(m => m.ProjectDetailComponent),
    title: 'Project Case Study — Said Oubaaisse'
  },
  {
    path: 'skills',
    loadComponent: () => import('./pages/skills/skills.component').then(m => m.SkillsComponent),
    title: 'Skills & Stack — Said Oubaaisse'
  },
  {
    path: 'experience',
    loadComponent: () => import('./pages/experience/experience.component').then(m => m.ExperienceComponent),
    title: 'My Journey — Said Oubaaisse'
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'About — Said Oubaaisse'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'Contact — Said Oubaaisse'
  },

  // Aliases and backward-compatible redirects
  {
    path: 'work',
    redirectTo: 'projects',
    pathMatch: 'full'
  },
  {
    path: 'work/:id',
    redirectTo: 'projects/:id',
    pathMatch: 'full'
  },
  {
    path: 'journey',
    redirectTo: 'experience',
    pathMatch: 'full'
  },
  {
    path: 'learn',
    redirectTo: 'skills',
    pathMatch: 'full'
  },
  {
    path: 'notes',
    redirectTo: 'skills',
    pathMatch: 'full'
  },
  {
    path: 'lab',
    redirectTo: 'projects',
    pathMatch: 'full'
  },
  {
    path: 'building',
    redirectTo: 'projects',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
