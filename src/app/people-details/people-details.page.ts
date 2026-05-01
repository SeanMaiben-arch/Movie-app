import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton } from '@ionic/angular/standalone';
import { MyHttpService } from '../Services/my-http-service';
import { StorageService } from '../Services/storage-service';
import { IonCard, IonCardContent, IonCardHeader, IonLabel, IonCardSubtitle, IonCardTitle, IonItem, IonItemDivider, IonList, IonThumbnail} from '@ionic/angular/standalone';
import { Router, RouterLink } from '@angular/router';




@Component({
  selector: 'app-people-details',
  templateUrl: './people-details.page.html',

  standalone: true,
  imports: [IonContent, IonThumbnail, IonHeader, IonTitle, IonToolbar, IonLabel, IonItem, IonItemDivider, CommonModule, FormsModule, CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonList, IonButton, RouterLink]
})
export class PeopleDetailsPage {

  url: any;
  personInfo: any;
  castInfo: any;
  crewInfo: any;


  constructor(private StorageService: StorageService, private HttpService: MyHttpService, private router: Router) { }


  async ionViewWillEnter() {
   await this.getPeopleObject();
  }

async getPeopleObject(){ //retrieves the specific person attributes
var obj = await this.StorageService.getMoviekey("person")
if(obj == null){console.warn("no people details found!"); return} //if the object returned from the get req is null, log a warning and exit the method to avoid errors from trying to access properties of a null object

var result = obj;
this.url = `https://api.themoviedb.org/3/person/${result.id}?api_key=ad08d963abc8cef24f8115735192612a` 
this.getPersonalDetails(this.url)
}



async getPersonalDetails(url: any){ //uses the get method from the HttpService to get the person JSON obj containing details of the cast & crew
  const options = { url: this.url }; //sets the url string to be a url object
  let results = await this.HttpService.getDetails(options);
  this.personInfo = results.data;     //stores the JSON data from the get req in the peopleDetails array
  this.url = `https://api.themoviedb.org/3/person/${this.personInfo.id}/movie_credits?api_key=ad08d963abc8cef24f8115735192612a`;
  this.getMovieCredits(this.url); //calls method to get the movies the person was in
}

async getMovieCredits(url: any){ //uses the get method from the HttpService to get the person JSON obj containing details of the movies they were in
  const options = { url: this.url };
let results = await this.HttpService.getDetails(options);
this.castInfo = results.data.cast; //stores the JSON data from the get req in the castInfo array
this.crewInfo = results.data.crew; //stores the JSON data from the get req in the crewInfo array
}

openMovie(movie: any){ //navigates to the movie-details page
  var result = movie;
  this.StorageService.openMovie(result);
}


}
