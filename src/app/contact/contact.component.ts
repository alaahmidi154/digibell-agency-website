import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  mapUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) {
    const rawUrl =
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.8330484524217!2d10.309347631694706!3d36.87041480788896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2b4e75378c25b%3A0xcbda04e22a685af7!2sMillenium%20Center%2C%20N9%2C%20La%20Marsa!5e0!3m2!1sen!2stn!4v1738492776342!5m2!1sen!2stn';
    this.mapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(rawUrl);
  }
}