import { Component } from '@angular/core';

interface Service {
  title: string;
  description: string;
  variantWord: string; // one..six, maps to the original CSS class suffixes
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services: Service[] = [
    {
      variantWord: 'one',
      title: 'SOCIAL MEDIA MARKETING',
      description: `Campagnes de réseaux sociaux, événements de réseaux sociaux, conception
        et développement d'outils digitaux, sites Web et portails en ligne, applications mobiles.`
    },
    {
      variantWord: 'two',
      title: 'INFLUENCERS MARKETING',
      description: `Gestion et boosting de campagnes à travers les influenceurs locaux, production
        de contenu virale selon le secteur d'activités, mise en contact avec les KOL.`
    },
    {
      variantWord: 'three',
      title: 'SOCIAL MEDIA MANAGEMENT',
      description: `Community Management, production et planification de contenu, rédaction web,
        analyse, métriques, reporting, veille digitale.`
    },
    {
      variantWord: 'four',
      title: 'STRATÉGIES ET AUDITS RS & DIGITAL',
      description: `Stratégies de réseaux sociaux, veille concurrentielle, audits social media, audits
        de communautés et de conversations, audits de propriété, benchmarking sectoriel.`
    },
    {
      variantWord: 'five',
      title: 'FORMATION ET ATELIERS RS',
      description: `Ateliers sur la stratégie des réseaux sociaux, ateliers sur la gestion des crises,
        formation sur les réseaux sociaux, ateliers sur la création d'annonces et de contenu.`
    },
    {
      variantWord: 'six',
      title: 'PERSONAL BRANDING',
      description: `Réseaux sociaux et conseil, formation aux médias, image de marque en ligne, conseil en image.`
    }
  ];
}