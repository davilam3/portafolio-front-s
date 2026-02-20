import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { PersonService } from '../../core/services/person.service';
import { PersonCardComponent } from '../../shared/components/person-card.component';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [NgFor, PersonCardComponent],
  template: `<p>home works!</p>`,
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {

  constructor(public personService: PersonService) { }

  ngOnInit() {
    this.personService.loadPersons();
  }

  toggleFilter() {
    this.personService.toggleFilter();
  }
}