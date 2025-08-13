import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../services/contact.service';
import { IContact } from '../../models/contact.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-list.component.html',
  styleUrls: ['./contact-list.component.css']
})
export class ContactListComponent implements OnInit {
  contacts: IContact[] = [];
  searchTerm: string = '';
  // Nuevo evento para notificar qué contacto se debe editar
  @Output() editContactEvent = new EventEmitter<IContact>();

  constructor(private contactService: ContactService) { }

  ngOnInit(): void {
    this.getContacts();
  }

  getContacts(): void {
    this.contactService.searchContacts(this.searchTerm).subscribe(
      contacts => this.contacts = contacts
    );
  }
//evento de eliminar
  deleteContact(id: string): void {
    this.contactService.deleteContact(id).subscribe(() => {
      this.getContacts();
    });
  }

  // evento de edición
  editContact(contact: IContact): void {
    this.editContactEvent.emit(contact);
  }
}