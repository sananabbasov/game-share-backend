package az.itbtechno.gameshare.services.impls;

import az.itbtechno.gameshare.models.Product;
import az.itbtechno.gameshare.repositories.ProductRepository;
import az.itbtechno.gameshare.services.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public List<Product> getHomeGames() {
        List<Product> products = productRepository.findAll();
        return List.of();
    }
}
