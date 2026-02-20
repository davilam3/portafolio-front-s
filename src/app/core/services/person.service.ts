import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PersonDetail, PersonSummary } from '../models/person.model';

@Injectable({ providedIn: 'root' })
export class PersonService {

  private api = 'http://localhost:8080/api/persons';

  persons = signal<PersonSummary[]>([]);
  showOnlyActive = signal(false);

  constructor(private http: HttpClient) { }
  getPersonById(id: number) {
    return this.http.get<PersonDetail>(`${this.api}/${id}`);
  }

  loadPersons() {
    const params = this.showOnlyActive()
      ? { params: { activeOnly: true } }
      : {};

    this.http.get<PersonSummary[]>(this.api, params)
      .subscribe(data => this.persons.set(data));
  }

  toggleFilter() {
    this.showOnlyActive.set(!this.showOnlyActive());
    this.loadPersons();
  }

  toggleActive(id: number) {
    return this.http.patch(`${this.api}/${id}/toggle-active`, {});
  }
}