import { Component, inject, OnInit,signal,ViewChild, TemplateRef } from '@angular/core';
import { ContactUseCase } from '../../application/contact.usecase';
import { FormsModule } from '@angular/forms';
import { Contact } from '../../domain/entities/contact.entity';
import { CommonModule } from '@angular/common';
import { Table } from '../shared/table/table';
import { WizardModal } from '../shared/modals/wizard-modal/wizard-modal';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-list',
  templateUrl: './contact.html',
  imports: [CommonModule,FormsModule,Table,WizardModal,ReactiveFormsModule],
})
export class ContactListComponent implements OnInit {
  private contactUseCase = inject(ContactUseCase);
  private fb = inject(FormBuilder);

  contacts: Contact[] = [];
  loading = signal(false);
  error = signal('');
  showModal = false;
  success='';

  contactForm!: FormGroup;

  contactColumns = [
  { key: 'id', label: 'ID' },
  { key: 'nombre', label: 'Nombre' },
  { key: 'apellido', label: 'Apellido' },
  { key: 'email', label: 'Email' },
  { key: 'telefonos', label: 'Teléfonos' },
  { key: 'acciones', label: 'Acciones' }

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
     this.initForm();
  }



initForm(): void {
    this.contactForm = this.fb.group({
      id: [null], // campo opcional
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefonos: this.fb.array([this.fb.control('', Validators.required)])
    });
  }

  get telefonos(): FormArray {
    return this.contactForm.get('telefonos') as FormArray;
  }

  addPhone(): void {
    this.telefonos.push(this.fb.control('', Validators.required));
  }

  removePhone(index: number): void {
    this.telefonos.removeAt(index);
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
   if (this.contactForm.valid) {
    const contact: Contact = this.contactForm.value;

    try {
      if (contact.id) {
        // ya existe → actualizar
        await this.contactUseCase.update(contact);
        this.success = 'Contacto actualizado correctamente';
      } else {
        // nuevo → agregar
        await this.contactUseCase.add(contact);
        this.success = 'Contacto creado correctamente';
      }

      this.closeModals();
      this.initForm(); // reinicia el formulario
      await this.loadData();
    } catch {
      this.error.set('Error guardando contacto');
    }
  }else{
    this.contactForm.markAllAsTouched();
    //this.error.set('Debes completar todos los campos obligatorios');
  }

}

async deleteContact(id: number) {
  const confirmed = window.confirm('¿Seguro que deseas eliminar este contacto?');
  if (!confirmed) return;
  await this.contactUseCase.delete(id);
  await this.loadData();
}

openEditModal(contact: Contact) {
  this.showModal = true;
   this.contactForm.patchValue({
    id: contact.id,
    nombre: contact.nombre,
    apellido: contact.apellido,
    email: contact.email
  });
  this.telefonos.clear();
  contact.telefonos.forEach(t => this.telefonos.push(this.fb.control(t)));
  this.Steps = [
      { label: 'Datos de contacto', content: this.Step1 },

    ];

}

async resetAll(): Promise<void> {
  localStorage.removeItem('contacts'); // borra solo los contactos
  // Si quieres limpiar TODO localStorage, usa localStorage.clear();
  this.contacts = [];
  this.success = 'Todos los contactos fueron eliminados';
  await this.loadData();
}

}
