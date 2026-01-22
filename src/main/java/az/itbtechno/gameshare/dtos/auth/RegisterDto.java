package az.itbtechno.gameshare.dtos.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.validator.constraints.Length;

@Getter
@Setter
public class RegisterDto {

    @Length(min = 3, max = 20, message = "Username must be between 3 and 20 characters")
    private String username;
    @Length(min = 3, max = 20, message = "Firstname must be between 3 and 20 characters")
    private String firstname;
    @Length(min = 3, max = 20, message = "Lastname must be between 3 and 20 characters")
    private String lastname;
    @Email(message = "Invalid email address")
    private String email;
    @Pattern(regexp = "^(?=.*\\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\\w\\d\\s:])([^\\s]){8,16}$", message = "Password must include symbols")
    private String password;
}
