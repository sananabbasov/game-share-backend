package az.itbtechno.gameshare.repositories;

import az.itbtechno.gameshare.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
}
