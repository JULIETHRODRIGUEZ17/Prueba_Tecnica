using Contacts.Data;
using Contacts.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class ContactsController : ControllerBase
{
    // Método para obtener todos los contactos o buscar por nombre
    [HttpGet] // GET /api/contacts?name=
    public IActionResult GetContacts([FromQuery] string? name)
    {
        // Si no se proporciona un nombre, devuelve todos los contactos.
        if (string.IsNullOrEmpty(name))
        {
            return Ok(ContactRepository.Contacts);
        }

        // Si se proporciona un nombre, busca los contactos que coincidan.
        var filteredContacts = ContactRepository.Contacts
            .Where(c => c.Name.Contains(name, StringComparison.OrdinalIgnoreCase))
            .ToList();
        return Ok(filteredContacts);
    }
    // Método para obtener un contacto específico por su ID
    [HttpGet("{id}")] // GET /api/contacts/{id}
    public IActionResult GetContact(Guid id)
    {
        var contact = ContactRepository.Contacts.FirstOrDefault(c => c.Id == id);
        if (contact == null)
        {
            return NotFound();
        }
        return Ok(contact);
    }

    // Método para agregar un nuevo contacto
    [HttpPost] // POST /api/contacts
    public IActionResult AddContact([FromBody] Contact newContact)
    {
        if (string.IsNullOrEmpty(newContact.Name))
        {
            return BadRequest("El nombre es requerido.");
        }
        newContact.Id = Guid.NewGuid();
        ContactRepository.Contacts.Add(newContact);
        return CreatedAtAction(nameof(GetContact), new { id = newContact.Id }, newContact);
    }
    // Método para actualizar un contacto
    [HttpPut("{id}")] // PUT /api/contacts/{id}
    public IActionResult UpdateContact(Guid id, [FromBody] Contact updatedContact)
    {
        // 1. Busca el contacto por su ID
        var existingContact = ContactRepository.Contacts.FirstOrDefault(c => c.Id == id);

        // 2. Si no se encuentra, retorna un error 404
        if (existingContact == null)
        {
            return NotFound();
        }

        // 3. Si se encuentra, actualiza sus propiedades con los nuevos datos
        existingContact.Name = updatedContact.Name;
        existingContact.Phone = updatedContact.Phone;
        existingContact.Email = updatedContact.Email;

        // 4. Retorna el código 204 No Content (indica que la actualización fue exitosa)
        return NoContent();
    }

    // Método para eliminar un contacto por su ID
    [HttpDelete("{id}")] // DELETE /api/contacts/{id}
    public IActionResult DeleteContact(Guid id)
    {
        var contactToDelete = ContactRepository.Contacts.FirstOrDefault(c => c.Id == id);
        if (contactToDelete == null)
        {
            return NotFound();
        }
        ContactRepository.Contacts.Remove(contactToDelete);
        return NoContent();
    }
}