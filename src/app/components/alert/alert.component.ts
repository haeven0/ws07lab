import { Component, ViewChild } from '@angular/core';
import { IonAlert } from '@ionic/angular/standalone';

@Component({
  selector: 'app-example',
  templateUrl: 'example.component.html',
  styleUrls: ['example.component.css'],
  imports: [IonAlert],
})
export class Alert {
  @ViewChild('myAlert', { static: true }) myAlert!: IonAlert;

  alertButtons = ['Action'];

  // Call this function wherever you want to trigger the alert
  async showAlert() {
    await this.myAlert.present();
  }

  // Example: Trigger on page load
  ngOnInit() {
    this.showAlert();
  }
}
