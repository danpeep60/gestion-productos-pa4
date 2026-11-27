import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Producto } from '../models/producto';
import { CrudService } from './crud.service';

@Injectable({ providedIn: 'root' })
export class ProductoService extends CrudService<Producto> {
  constructor(http: HttpClient) {
    super(http, `${environment.apiUrl}/productos`);
  }
}