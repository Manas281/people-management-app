import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-delete-person',
  template: ''
})
export class DeletePersonComponent implements OnInit {

  constructor(
    private route: ActivatedRoute,
    private service: PersonService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.paramMap.get('id');
    if (confirm('Are you sure you want to delete this person?')) {
      this.service.deletePerson(id).subscribe(() => {
        alert('Person deleted successfully');
        this.router.navigate(['/people']);
      });
    } else {
      this.router.navigate(['/people']);
    }
  }
}
