import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { PersonSummary } from '../../core/models/person.model';
import { PersonService } from '../../core/services/person.service';
import { NgClass, NgFor, NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-person-card',
  imports: [NgClass, NgIf, NgFor],
  templateUrl: './person-card.component.html',
  template: `
    <div class="card">
      <h3>{{ person.firstName }} {{ person.lastName }}</h3>
      <p>{{ person.profession }}</p>
      <p>{{ person.location }}</p>
      <p>Proyectos: {{ person.projectCount }}</p>

      <button (click)="verProyectos()">Ver Proyectos</button>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #ccc;
      padding: 1rem;
      margin: 1rem 0;
    }
  `]
})

export class PersonCardComponent {

  @Input() person!: PersonSummary;

  constructor(
    private router: Router,
    private personService: PersonService
  ) {}

  verProyectos() {
    this.router.navigate(['/proyectos', this.person.id]);
  }

  toggleActive() {
    this.personService.toggleActive(this.person.id)
      .subscribe(() => this.personService.loadPersons());
  }

  iconFor(linkName: string): string {
    const name = linkName.toLowerCase();
    if (name.includes('github')) return '🐙';
    if (name.includes('linkedin')) return '💼';
    return '🔗';
  }
}