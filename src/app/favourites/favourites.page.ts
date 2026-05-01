import { Component} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonSearchbar, IonInput} from '@ionic/angular/standalone';
import { MyHttpService } from '../Services/my-http-service';
import { StorageService } from '../Services/storage-service';
import { Router, RouterLink } from '@angular/router';
import { Favourites } from '../Services/favourites';

@Component({
  selector: 'app-favourites',
  templateUrl: './favourites.page.html',

  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButton, IonSearchbar, IonInput, RouterLink]
})
export class FavouritesPage{

  favouriteMovies: any = [];
 
  ionViewWillEnter(){ //ensures that if the user adds a movie to their favourites list, the updated list will be loaded to display the updated movies
    this.initFavourites();
  }

  constructor(private HttpService: MyHttpService, private StorageService: StorageService, private router: Router, private favourites: Favourites) { }

  async initFavourites(){ //retrieves the movies in the favourites list using the getFav method from the Favourites service
    this.favouriteMovies = await this.favourites.getFav(); //calls the method from the favourites service to initialise the favourites array or if already exists, return it
}

async removeFavourite(movieId: number){ //removes a movie from the favourites list using the removeFavourite method from the Favourites service
  await this.favourites.removeFavourite(movieId);
  await this.initFavourites(); //reinitialises the favourites array to update the displayed list of favourite movies
}

openMovie(movie: any){ //navigates to the movie-details page if the user views the details of a movie from their favourites page
this.StorageService.openMovie(movie); //calls the method from the storageservice
}

}