package az.itbtechno.gameshare.services.impls;

import az.itbtechno.gameshare.dtos.auth.RegisterDto;
import az.itbtechno.gameshare.models.User;
import az.itbtechno.gameshare.repositories.UserRepository;
import az.itbtechno.gameshare.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void register(RegisterDto registerDto) {
        User user = new User();



        String encodedPassword = passwordEncoder.encode(registerDto.getPassword());
        user.setEmail(registerDto.getEmail());
        user.setPassword(encodedPassword);
        user.setUsername(registerDto.getUsername());
        user.setFirstname(registerDto.getFirstname());
        user.setLastname(registerDto.getLastname());
        userRepository.save(user);
    }
}
