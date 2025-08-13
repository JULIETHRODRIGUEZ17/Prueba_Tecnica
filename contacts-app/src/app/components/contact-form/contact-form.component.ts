import { Component, EventEmitter, Output, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';
import { IContact } from '../../models/contact.model';

@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent implements OnChanges {
  // Objeto para manejar los datos del formulario, ya sea para crear o editar
  newContact: Partial<IContact> = { name: '', phone: '', email: '' };
  
  // @Input para recibir el contacto a editar desde el componente padre
  @Input() contactToEdit: IContact | null = null;
  
  // @Output para notificar al componente padre que se ha guardado un contacto
  @Output() contactAdded = new EventEmitter<void>();

  constructor(private contactService: ContactService) { }

  // Este método se activa cuando cambia el Input 'contactToEdit'
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contactToEdit'] && changes['contactToEdit'].currentValue) {
      // Si recibimos un contacto para editar, cargamos sus datos en el formulario
      this.newContact = { ...this.contactToEdit };
    }
  }

  saveContact(): void {
    if (this.newContact.name && this.newContact.phone) {
      if (this.contactToEdit && this.newContact.id) {
        // Lógica para actualizar (PUT) si hay un contacto para editar
        this.contactService.updateContact(this.newContact.id, this.newContact).subscribe(() => {
          this.resetForm();
          this.contactAdded.emit();
        });
      } else {
        // Lógica para crear (POST) si es un nuevo contacto
        this.contactService.addContact(this.newContact).subscribe(() => {
          this.resetForm();
          this.contactAdded.emit();
        });
      }
    }
  }
  
  // Método para limpiar el formulario después de guardar
  resetForm(): void {
    this.newContact = { name: '', phone: '', email: '' };
    this.contactToEdit = null;
  }
}