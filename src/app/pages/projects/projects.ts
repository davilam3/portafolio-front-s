import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProjectService } from '../../core/services/project.service';
import { NgFor, NgIf } from '@angular/common';
import { PersonDetail } from '../../core/models/person.model';
import { Project } from '../../core/models/project.model';
import { PersonService } from '../../core/services/person.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [NgIf, NgFor, CurrencyPipe],
  template: `<p>projects works!</p>`,
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent implements OnInit {

  person = signal<PersonDetail | null>(null);
  projects = signal<Project[]>([]);
  filterApplied = signal(false);
  minCost = signal<number | null>(null);
  error = signal<string | null>(null);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService,
    private personService: PersonService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.error.set('La persona no existe');
      return;
    }

    this.loadPerson(id);
    this.loadProjects(id);
  }

  loadPerson(id: number) {
    this.personService.getPersonById(id).subscribe({
      next: data => this.person.set(data),
      error: () => this.error.set('La persona no existe')
    });
  }

  loadProjects(id: number, minCost?: number) {
    this.projectService.getProjects(id, minCost).subscribe(data => {
      this.projects.set(data.projects);
      this.filterApplied.set(data.filterApplied);
      this.minCost.set(data.minCost);
    });
  }

  applyFilter(value: string) {
    const cost = Number(value);
    if (cost >= 0) {
      this.loadProjects(this.person()!.id, cost);
    }
  }

  clearFilter() {
    this.loadProjects(this.person()!.id);
  }

  goHome() {
    this.router.navigate(['/home']);
  }

  iconFor(name: string): string {
    if (name.toLowerCase().includes('repo')) return '📦';
    if (name.toLowerCase().includes('demo')) return '🚀';
    return '🔗';
  }
}