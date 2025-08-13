using Contacts.Models;

namespace Contacts.Data
{
    public static class ContactRepository
    {
        public static List<Contact> Contacts { get; } = new List<Contact>();

        static ContactRepository()
        {
            
            Contacts.Add(new Contact { Id = Guid.NewGuid(), Name = "Juan Pérez", Phone = "123456789", Email = "juan.perez@example.com" });
            Contacts.Add(new Contact { Id = Guid.NewGuid(), Name = "Ana García", Phone = "987654321", Email = "ana.garcia@example.com" });
        }
    }
}