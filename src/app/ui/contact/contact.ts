import { Component, inject, OnInit,signal,ViewChild, TemplateRef } from '@angular/core';
import { ContactUseCase } from '../../application/contact.usecase';
import { FormsModule } from '@angular/forms';
import { Contact } from '../../domain/entities/contact.entity';
import { CommonModule } from '@angular/common';
import { Table } from '../shared/table/table';
import { WizardModal } from '../shared/modals/wizard-modal/wizard-modal';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact.html',
  imports: [CommonModule,FormsModule,Table,WizardModal],
})
export class ContactListComponent implements OnInit {
  private contactUseCase = inject(ContactUseCase);

  contacts: Contact[] = [];
  loading = signal(false);
  error = signal('');
  showModal = false;
  success='';

  contactColumns = [
  { key: 'id', label: 'ID' },
  { key: 'nombre', label: 'Nombre' },
  { key: 'apellido', label: 'Apellido' },
  { key: 'email', label: 'Email' },

];
contact = {
      nombre: '',
      apellido: '',
      email: '',
      telefonos: [],
};
@ViewChild('Step1') Step1!: TemplateRef<any>;
Steps: any[] = [];


ngOnInit(): void {
    this.loadData();
  }

async loadData(): Promise<void> {
    this.loading.set(true);
    try {
      this.contacts = await this.contactUseCase.getAll();
      console.log('Contacts loaded:', this.contacts);
    } catch (err) {
      this.error.set('Error cargando contactos');
    } finally {
      this.loading.set(false);
    }
  }

  openModal(): void{
      this.showModal = true;
      this.Steps = [
      { label: 'Datos de contacto', content: this.Step1 },

    ];

  }
  closeModals(): void {
    this.showModal = false;

  }

  async save(): Promise<void> {

     try {
      await this.contactUseCase.add(this.contact);
      this.success = 'Contacto creado correctamente';
      this.closeModals();
      this.contact= {nombre: '', apellido: '', email: '', telefonos: [],};
      await this.loadData();
     } catch {

     } finally {

    }

}

}
