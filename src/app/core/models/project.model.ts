import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ProjectModel {

//   constructor() { }

// }
export interface ProjectLink {
  name: string;
  url: string;
}

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string;
  status: string;
  cost: number;
  startDate: string;
  endDate: string | null;
  projectLink: {
    name: string;
    url: string;
  } | null;
}

export interface PersonProjectsResponse {
  personId: number;
  personName: string;
  active: boolean;
  filterApplied: boolean;
  minCost: number | null;
  projectCount: number;
  projects: Project[];
}