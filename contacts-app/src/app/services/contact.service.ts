import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IContact } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'https://localhost:7257/api/contacts';

  constructor(private http: HttpClient) { }

  getContacts(): Observable<IContact[]> {
    return this.http.get<IContact[]>(this.apiUrl);
  }
  // buscar un contacto
  searchContacts(name: string): Observable<IContact[]> {
    if (!name) {
      return this.getContacts();
    }
    const params = new HttpParams().set('name', name);
    return this.http.get<IContact[]>(this.apiUrl, { params });
  }
//agregar un contacto
  addContact(contact: Partial<IContact>): Observable<IContact> {
    return this.http.post<IContact>(this.apiUrl, contact);
  }

  // actualizar un contacto existente (PUT)
  updateContact(id: string, contact: Partial<IContact>): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, contact);
  }
//eliminar un contacto
  deleteContact(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}