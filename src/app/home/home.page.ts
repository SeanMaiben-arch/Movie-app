import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonSearchbar, IonInput} from '@ionic/angular/standalone';
import { MyHttpService } from '../Services/my-http-service';
import { HttpOptions } from '@capacitor/core';
import { CommonModule } from '@angular/common';
import { StorageService } from '../Services/storage-service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Favourites } from '../Services/favourites';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonSearchbar, IonInput],
})

export class HomePage {

TrendingMovieData: any;

  options: HttpOptions = {
    url: 'https://api.themoviedb.org/3/trending/movie/day?api_key=ad08d963abc8cef24f8115735192612a'
  }

  searchTerm: string = ""; //variable to hold the search term entered by the user

  constructor(private HttpService: MyHttpService, private StorageService: StorageService, private router: Router, private favourites: Favourites) {}


ngOnInit(){
  this.TrendingMovieData = [];
this.getTrendingMovies();
}


async getTrendingMovies(){
  let results = await this.HttpService.getDetails(this.options);
  this.TrendingMovieData = results.data.results;}


async search(){ //searches for movies based on the search term entered by the user
await this.StorageService.set("searchTerm", this.searchTerm);
this.router.navigate(['search-results'])
}

openMovie(movie: any){ //navigates to the movie-details page
  this.StorageService.openMovie(movie);}

  async addToFavourites(movie:any){ //adds a movie to the favourites list using the addFav method from the Favourites service
  await this.favourites.addFav(movie);}

  FavouritesPage(){ //navigates to the favourites page
    this.router.navigate(['favourites'])
  }

}