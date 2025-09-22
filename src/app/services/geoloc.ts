import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Geoloc {
  myLatLng = signal("Latitude: {{lat}} | Longitude: {{lng}}");
}
