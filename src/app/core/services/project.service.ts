import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PersonProjectsResponse } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {

  private api = 'http://localhost:8080/api/persons';

  constructor(private http: HttpClient) { }

  getProjects(personId: number, minCost?: number) {
    let url = `${this.api}/${personId}/projects`;
    if (minCost !== undefined) {
      url += `?minCost=${minCost}`;
    }
    return this.http.get<PersonProjectsResponse>(url);
  }
}