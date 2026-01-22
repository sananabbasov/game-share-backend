package az.itbtechno.gameshare.services;

import az.itbtechno.gameshare.dtos.auth.RegisterDto;
import az.itbtechno.gameshare.models.User;

public interface UserService {

    void register(RegisterDto registerDto);
}
