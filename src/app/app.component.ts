import { Component } from '@angular/core';
import { IonApp, IonIcon, IonRouterOutlet, IonButtons,
  IonContent,
  IonHeader,
  IonMenu,
  IonMenuButton,
  IonTitle,
  IonToolbar, } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { book, school } from 'ionicons/icons'
import { NavigationComponent } from './components/navigation/navigation.component';


@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, IonIcon, IonButtons, IonContent, IonHeader, IonMenu, IonMenuButton, IonTitle, IonToolbar, NavigationComponent,], //add IonIcon here to use it all across your project
})
export class AppComponent {
  constructor() {
    addIcons({book, school}) //add this addIcon() inside constructor to load your icons globally... don't forget to import those icons in ionicons/icons and addIcons to ionicons
  }
}
