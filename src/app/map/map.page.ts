import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonFooter } from '@ionic/angular/standalone';
import { HeaderComponent } from '../components/header/header.component';
import * as L from 'leaflet';
import { Geolocation } from '@capacitor/geolocation';


@Component({
  selector: 'app-map',
  templateUrl: './map.page.html',
  styleUrls: ['./map.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonFooter, CommonModule, FormsModule, HeaderComponent]
})
export class MapPage implements AfterViewInit {
  map!:L.Map;
  lat: number = 0;
  lng: number = 0;

  async myLatLng(){
    try {
      const myPosition = await Geolocation.getCurrentPosition();
      this.lat = myPosition.coords.latitude;
      this.lng = myPosition.coords.longitude;
      this.initMap();  
    } catch (error) {
      console.log("Unable to get current location: ", error);
    }
    
  }

  initMap(){
    this.map=L.map('map-container',
      {
        center:[this.lat, this.lng],
        zoom: 13
      }
    );
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(this.map);
  
    const myCustomMarker = L.icon({
      iconUrl: 'assets/icon/marker-icon.png',
      shadowUrl: 'assets/icon/marker-shadow.png',
    });
    L.marker([this.lat, this.lng],{icon: myCustomMarker}).addTo(this.map);

    const myCustomMarker2 = L.icon({
      iconUrl: 'assets/icon/marker-icon.png',
      shadowUrl: 'assets/icon/marker-shadow.png',
    });
    L.marker([15.4883142, 120.97086925172022],{icon: myCustomMarker2}).addTo(this.map);

    setTimeout(()=>{
      this.map.invalidateSize()
    },200);  
  }

  constructor() { }

  ngAfterViewInit(): void {
    this.myLatLng();
  }

}
