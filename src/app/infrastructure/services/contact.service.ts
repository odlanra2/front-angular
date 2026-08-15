import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { Contact } from '../../domain/entities/contact.entity';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private jsonUrl = 'assets/contacts.json'; // archivo en assets
  private storageKey = 'contacts';

  constructor(private http: HttpClient) {}

  /*getAll(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.jsonUrl);
  }*/

  async getAll(): Promise<Contact[]> {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {

      return JSON.parse(stored);
    } else {
      const data = await firstValueFrom(this.http.get<Contact[]>(this.jsonUrl));
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      return data;
    }
  }

  async add(contact: Contact): Promise<void> {
    const contacts = await this.getAll();

    // Si ya hay contactos, busca el mayor ID y súmale 1
    const nextId = contacts.length > 0
      ? Math.max(...contacts.map(c => c.id ?? 0)) + 1
      : 1;

    contact.id = nextId;
    contacts.push(contact);

    localStorage.setItem(this.storageKey, JSON.stringify(contacts));
  }

  async update(contact: Contact): Promise<void> {
    const contacts = await this.getAll();
    const updated = contacts.map(c => c.id === contact.id ? contact : c);
    localStorage.setItem(this.storageKey, JSON.stringify(updated));
  }

  async delete(id: number): Promise<void> {
    const contacts = await this.getAll();
    const filtered = contacts.filter(c => c.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
  }
}
