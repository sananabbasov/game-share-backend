package az.itbtechno.gameshare.repositories;

import az.itbtechno.gameshare.models.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {
}
