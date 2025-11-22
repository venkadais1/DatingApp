// Each namespace is a logical representation of where this class is located. It's not physical file
// The 'API.Entities' namespace indicates that this class is part of the 'Entities' folder within the 'API' project.
namespace API.Entities;

public class AppUser
{
    public required string Id { get; set; } = Guid.NewGuid().ToString();
    public required string DisplayName { get; set; }
    public required string Email { get; set; }   

    /// <summary>
    /// hashed password
    /// </summary>
    public required byte[] PasswordHash { get; set; }

    /// <summary>
    /// Randomized password hash
    /// </summary>
    public required byte[] PasswordSalt { get; set; }

}
