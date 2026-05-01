import { Component } from '@angular/core';
import { RouterLink} from '@angular/router';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [RouterLink, IonApp, IonRouterOutlet],
})
export class AppComponent {
  constructor() {}
}
