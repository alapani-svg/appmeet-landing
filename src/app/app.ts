import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero} from './sections/hero/hero';
import { Features } from './sections/features/features';
import { Customers } from './sections/customers/customers';
import { Team} from './sections/team/team';
import { Testimonials } from './sections/testimonials/testimonials';
import { Loyalty } from './sections/loyalty/loyalty';
import { Counter } from './sections/counter/counter';
import { Pricing } from './sections/pricing/pricing';
import { Cta } from './sections/cta/cta';
import { Footer } from './sections/footer/footer';




@Component({
  selector: 'app-root',
  standalone:true,
  imports: [
    RouterOutlet,
    Hero,
    Features,
    Customers,
    Loyalty,
    Counter,
    Pricing,
    Team,
    Testimonials,
    Cta,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title='appmeet-landing';

}
