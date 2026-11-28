import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { JOURNEY, JourneyMilestone } from '../../data/journey';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './experience.component.html'
})
export class ExperienceComponent implements OnInit {
  milestones: JourneyMilestone[] = [];

  ngOnInit(): void {
    this.milestones = JOURNEY;
  }
}
