import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonSegment, IonSegmentButton, IonSegmentContent, IonLabel, IonSegmentView, IonItem, IonButton } from '@ionic/angular/standalone';
import { StorageService } from '../Services/storage-service';
import { MyHttpService } from '../Services/my-http-service';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonSegment, IonSegmentButton, IonSegmentContent, IonLabel, IonSegmentView, IonItem, IonButton, RouterLink]
})
export class MovieDetailsPage implements OnInit {

  movie: any = [];
  movieAttributes: any = [];
  movieDetails: any;
  url: any;
  
  constructor(private StorageService: StorageService, private HttpService: MyHttpService, private router: Router) { }

  ngOnInit() {
    this.movieDetails = [];
  }

  ionViewWillEnter() { //ensures that if movie key value changes (like if a user wants to view the details of a movie from the credits of a cast/crew), the updated value associated with the key will be loaded to display the updated movie
  this.getMovieObjectFromStorage()
  }

async getMovieObjectFromStorage(){ //retrieves the specific movies attributes from the JSON object
this.movie = await this.StorageService.getMoviekey("movie") //calls the getMoviekey method from the StorageService to get the value associated with the "movie" key
this.url = `https://api.themoviedb.org/3/movie/${this.movie.id}/credits?api_key=ad08d963abc8cef24f8115735192612a` //add the specific movie id to the url to get the credits for that movie
this.getCastCrew(this.url) //calls method to get the cast and crew details for that movie using the url with the movie id
}


async getCastCrew(url: any){ //uses the get method from the HttpService to get the movie JSON obj containing details of the cast & crew
  const options = { url }; //sets the url string to be a url object
  let results = await this.HttpService.getDetails(options);
  this.movieDetails = results.data; //stores the JSON data from the get req in the movieDetails array
  this.DisplayPeople(this.movieDetails);//calls method to display cast & crew details
 
}


 DisplayPeople(object: any){ //gets the cast and crew arrays from the movieDetails[] containing the overall JSON
if(object == null){console.warn("no people details found!"); return} //if the object returned from the get req is null, log a warning and exit the method to avoid errors from trying to access properties of a null object

let htmlForList: string = ""; //initialises a local vairable to hold the HTML for the cast details to be injected into the page

for(let cast of object.cast){ //first for loop to get the details from the cast array of the JSON object
  let imgUrl = "https://image.tmdb.org/t/p/original/"+cast.profile_path; //gets the image url for the cast member
  imgUrl = "<img src='"+imgUrl+"' width='150' height='200'>"; //creates an img tag with the url and sets the dimensions

                                        //The JSON method stores the cast object as a string in the data-cast-json attribute of this ion card
  htmlForList +=`<ion-card data-cast-json='${JSON.stringify(cast)}'>${imgUrl}<ion-card-header><ion-card-title>${cast.name}</ion-card-title><ion-card-subtitle>${cast.character}</ion-card-subtitle></ion-card-header><ion-button class='cast-details-btn' fill='clear'>View Details</ion-button></ion-card>`}

const castElement = document.getElementById("cast")!;
castElement.innerHTML = htmlForList;

//Adds a click listener after injecting HTML 
castElement.querySelectorAll('.cast-details-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {         //e here represents the event, being a 'click action'
    const castCard = (e.target as HTMLElement).closest('ion-card'); //finds the closest ion-card element to the clicked button, which is the card containing the details of the cast member whose details the user wants to view
    const castJson = castCard?.getAttribute('data-cast-json'); //retrieves the value of the data-cast-json attribute of that ion-card, which is the JSON string containing the details of the cast member
    if (castJson) {
      this.openPeople(JSON.parse(castJson));} //if the JSON string exists, calls the openPeople method to navigate to the people-details page and view the details of that cast member
  });
});

let htmlForCrew: string = "";
for(let crew of object.crew){ //second for loop to get crew details from the same JSON object within the crew array
    let imgUrl = "https://image.tmdb.org/t/p/original/"+crew.profile_path; //gets the image url for the crew member
    imgUrl = "<img src='"+imgUrl+"' width='150' height='200'>"; //creates an img tag with the url and sets the dimensions

  htmlForCrew +=`<ion-card data-crew-json='${JSON.stringify(crew)}'>${imgUrl}<ion-card-header><ion-card-title>${crew.name}</ion-card-title><ion-card-subtitle>${crew.job}</ion-card-subtitle></ion-card-header><ion-button class='crew-details-btn' fill='clear'>View Details</ion-button></ion-card>`
    }

const crewElement = document.getElementById("crew")!;
crewElement.innerHTML = htmlForCrew;

//Adds a click listener after injecting HTML
crewElement.querySelectorAll('.crew-details-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {  //e here represents the event, being a 'click action'
    const crewCard = (e.target as HTMLElement).closest('ion-card'); //same logic as the cast details but just for crew members this time, finds the closest ion-card element to the clicked button, which is the card containing the details of the crew member whose details the user wants to view
    const crewJson = crewCard?.getAttribute('data-crew-json');
    if (crewJson) {
      this.openPeople(JSON.parse(crewJson)); }
  });
});
}

async openPeople(person:any){ //navigates to the people-details page
await this.StorageService.set("person", person)
this.router.navigate(['people-details'])
}



}
