import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../../service/weather.service';
import { Iweather } from '../../models/weather';
import { animate } from '@angular/animations';

@Component({
  selector: 'app-weather-dashboard',
  templateUrl: './weather-dashboard.component.html',
  styleUrls: ['./weather-dashboard.component.scss']
})
export class WeatherDashboardComponent implements OnInit {

  data !:Iweather; 

  constructor(
    private _weatherService : WeatherService
  ) { }

  ngOnInit(): void {
    this.getWeather("pune","")
  }

 getWeather(city:string,input:any){
       this._weatherService.fetchWeather(city)
    .subscribe({
      next:res=>{
        this.data = res
       input.value =""
      }
    })
  } 
}
