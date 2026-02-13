import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService   {
  
  private readonly ApiConfig ={
    base_url : "https://api.openweathermap.org/data/2.5/weather",
    appid :"749d559f65478b81deb9c3822e32d251"
  }

  constructor(
    private _http : HttpClient
  ) { }


  fetchWeather(city: string): Observable<any> {
  let params = new HttpParams()
    .set('q', city)
    .set('appid', this.ApiConfig.appid)
    .set('units', 'metric');

  return this._http.get(
    this.ApiConfig.base_url,
    { params }
  );
}

}
//  "?units=metric&q=latur&appId=cc37a8dcfe79d181cf9eb86ac5dac425"