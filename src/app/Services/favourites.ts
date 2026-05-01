import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root',
})
export class Favourites {
  
constructor(private storage: Storage) {}

favouritesKey = 'favourites';



async getFav(){
  var favourites = await this.storage.get(this.favouritesKey); //gets the value associated with the key 'favouritesKey'
  if(favourites){
    return favourites; //if the value already exists (on first call it won't) it will return the value associted with the key
  } else {
    return []; //to save multiple values to the same key, when this function is first used and the value associated with the key is empty, the value will be set to be an empty array, so we can store the movies for the favourites page
  } }

async addFav(movie:any){
  var favourites = await this.getFav();
var exists = favourites.some((fav: any) => fav.id === movie.id); //compares the movies already in favourites against the movie the user is trying to add
if(exists){ return;} //if the movie is already in favourites, it will not be added again
favourites.push(movie); //if the movie is not already in favourites; adds it to the array of favourites to be saved with the key "favouritesKey"
await this.storage.set(this.favouritesKey, favourites); //saves the updated array to the key
}

async removeFavourite(movieId: number){
  var favourites = await this.getFav(); 
  var updatedFavourites = favourites.filter((fav: any) => fav.id !== movieId); //creates a new array of favourites that does not include the movie with the id that matches the id of the movie the user is trying to remove
  await this.storage.set(this.favouritesKey, updatedFavourites); //saves the updated array to the key
}




}
