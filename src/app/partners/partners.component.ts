import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.css']
})
export class PartnersComponent {
  partners = Array.from({ length: 9 }, (_, i) => `assets/images/partners (${i + 1}).webp`);
}