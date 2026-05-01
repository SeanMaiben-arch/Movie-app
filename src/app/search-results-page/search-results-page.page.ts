import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton } from '@ionic/angular/standalone';
import { MyHttpService } from '../Services/my-http-service';
import { StorageService } from '../Services/storage-service';
import { Router, RouterLink } from '@angular/router';
import { HttpOptions } from '@capacitor/core';
import { Favourites } from '../Services/favourites';

@Component({
  selector: 'app-search-results-page',
  templateUrl: './search-results-page.page.html',
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, CommonModule, FormsModule, IonCardTitle, IonButton, RouterLink]
})
export class SearchResultsPagePage implements OnInit {

  
    options: HttpOptions = {
      url: 'https://api.themoviedb.org/3/search/movie?query=&api_key=ad08d963abc8cef24f8115735192612a'
    }

  keyword: string = ""; //variable to hold the search term retrieved from storage
  searchMovieInfo!:any; //variable to hold the search results retrieved from the API

  constructor(private HttpService: MyHttpService, private StorageService: StorageService, private router: Router, private favourites: Favourites) { }

  ngOnInit() {
  this.getST();
  }

async getST(){ //retrieves the search term from storage to be used in the search results page
this.keyword = await this.StorageService.getMoviekey("searchTerm");
if(this.keyword == '') {this.router.navigate(['/home']); return} //if the search term is null, navigate back to the home page and exit the method to avoid errors from trying to access properties of a null object
this.options.url = `https://api.themoviedb.org/3/search/movie?query=${this.keyword}&api_key=ad08d963abc8cef24f8115735192612a`
var results = await this.HttpService.getDetails(this.options);
this.searchMovieInfo = results.data.results; //stores the JSON data from the get req in the searchMovieInfo variable
}

openMovie(movie: any){ //navigates to the movie-details page
  this.StorageService.openMovie(movie);
}

async addToFavourites(movie:any){ //adds a movie to the favourites list using the addFav method from the Favourites service
await this.favourites.addFav(movie);}

}
