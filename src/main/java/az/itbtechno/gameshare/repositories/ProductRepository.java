package az.itbtechno.gameshare.repositories;

import az.itbtechno.gameshare.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
