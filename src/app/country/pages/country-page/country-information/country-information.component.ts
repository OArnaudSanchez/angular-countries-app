import { DecimalPipe, KeyValuePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { CountryCardComponent } from "../../../components/country-card/country-card.component";
import { CountryMapComponent } from "../../../components/country-map/country-map.component";
import { Country } from '../../../models/country.model';

@Component({
  selector: 'country-information',
  imports: [DecimalPipe, KeyValuePipe, CountryMapComponent, CountryCardComponent],
  templateUrl: './country-information.component.html',
  styleUrl: './country-information.component.css',
})
export class CountryInformationComponent {
  country = input.required<Country>();
}
