import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class StorageService {

  constructor(private storage: Storage, private router: Router){
    this.init();
  }

  async init(){
    await this.storage.create();
}

async set(key:string, value:any){
  await this.storage.set(key, value);
}

async getMoviekey(key:string){
  return await this.storage.get(key);
}


async openMovie(movie:any){ //navigates to the movie-details page
await this.storage.set("movie", movie)
this.router.navigate(['movie-details'])
}

  
}
