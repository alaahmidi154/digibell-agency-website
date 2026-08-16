import { Component } from '@angular/core';

@Component({
  selector: 'app-trust',
  templateUrl: './trust.component.html',
  styleUrls: ['./trust.component.css']
})
export class TrustComponent {
  // trust (1) is intentionally skipped, matching the original markup (starts at 2)
  logos = Array.from({ length: 20 }, (_, i) => `assets/images/trust (${i + 2}).webp`);
}