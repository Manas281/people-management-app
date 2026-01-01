import { Component, OnInit } from '@angular/core';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-people-list',
  templateUrl: './people-list.component.html',
  styleUrls: ['./people-list.component.css']
})
export class PeopleListComponent implements OnInit {

  people: any[] = [];

  constructor(private service: PersonService) {}

  ngOnInit() {
    this.service.getPeople().subscribe(data => {
      this.people = data;
    });
  }
}
