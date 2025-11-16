import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServicePostfiles } from '../../services/service-postfiles';
import { FileModel } from '../../models/filemodel';

@Component({
  selector: 'app-testingfiles',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './testingfiles.html',
  styleUrl: './testingfiles.css',
})
export class Testingfiles {
  @ViewChild('cajafile') cajafile!: ElementRef;
  public fileContent: string;
  public urlFileUpload!: string;

  constructor(private _service: ServicePostfiles) {
    this.fileContent = '';
  }

  subirFichero(): void {
    let file = this.cajafile.nativeElement.files[0];
    let miPath = this.cajafile.nativeElement.value.split('\\');
    let ficheroNombre = miPath[2];
    console.log(ficheroNombre);
    let reader = new FileReader();
    reader.readAsArrayBuffer(file);
    reader.onloadend = () => {
      let buffer: ArrayBuffer;
      buffer = reader.result as ArrayBuffer;
      let base64: string;
      base64 = btoa(
        new Uint8Array(buffer).reduce((data, byte) => data + String.fromCharCode(byte), '')
      );

      this.fileContent = base64;
      let newFileModel = new FileModel(ficheroNombre, base64);
      this._service.postFile(newFileModel).subscribe((response) => {
        console.log(response);
        this.urlFileUpload = response.urlFile;
      });
    };
  }
}
