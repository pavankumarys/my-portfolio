import { Component, OnInit } from '@angular/core';
import { ProjectService, Project } from '../../services/project';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects implements OnInit {
   projects: Project[] = [];
   constructor(private projectService: ProjectService) {}
  ngOnInit(): void {
    this.projects = this.projectService.getProjects();
  }

}
