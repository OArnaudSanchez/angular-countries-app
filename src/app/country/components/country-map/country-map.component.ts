import {
  AfterViewInit,
  Component,
  ElementRef,
  input,
  viewChild,
} from '@angular/core';
import maplibregl, { LngLatLike } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

@Component({
  selector: 'app-country-map',
  imports: [],
  templateUrl: './country-map.component.html',
  styleUrl: './country-map.component.css',
})
export class CountryMapComponent implements AfterViewInit {
  countryName = input.required<string>();
  latitude = input.required<number>();
  longitude = input.required<number>();
  divMapElement = viewChild<ElementRef>('map');

  ngAfterViewInit() {
    if (!this.divMapElement()?.nativeElement) return;

    const element = this.divMapElement()!.nativeElement;

    const lngLat: LngLatLike = {
      lat: this.latitude(),
      lng: this.longitude(),
    };

    this.initializeMap(element, lngLat);
  }

  initializeMap(element: HTMLDivElement, lngLat: LngLatLike) {
    const map = new maplibregl.Map({
      container: element,
      style: 'https://demotiles.maplibre.org/globe.json',
      center: lngLat,
      zoom: 3,
      interactive: false,
      pitch: 1
    });

    new maplibregl.Marker({}).setLngLat(lngLat).addTo(map);

    map.addControl(new maplibregl.FullscreenControl());
    map.addControl(new maplibregl.GlobeControl());
  }
}
