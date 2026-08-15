import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ContactService } from '../infrastructure/services/contact.service';
import { Contact } from '../domain/entities/contact.entity';

@Injectable({ providedIn: 'root' })
export class ContactUseCase {
  private contactService = inject(ContactService);

  async getAll(): Promise<Contact[]> {
    return this.contactService.getAll();
  }

  async add(contact: Contact): Promise<void> {
   return this.contactService.add(contact);
  }

  async delete(id: number): Promise<void> {
   return this.contactService.delete(id);
  }

  async update(contact: Contact): Promise<void> {
   return this.contactService.update(contact);
  }
}
