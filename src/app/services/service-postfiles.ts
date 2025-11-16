import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FileModel } from '../models/filemodel';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServicePostfiles {
  constructor(private _http: HttpClient) {}

  postFile(fileModel: FileModel): Observable<any> {
    let json = JSON.stringify(fileModel);
    let header = new HttpHeaders().set('Content-type', 'application/json');
    let request = 'api/testingfiles';
    let url = 'https://apipostfiles.azurewebsites.net/' + request;
    return this._http.post(url, json, { headers: header });
  }
}
