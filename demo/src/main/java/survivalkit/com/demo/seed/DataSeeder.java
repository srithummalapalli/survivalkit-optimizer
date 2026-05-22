package survivalkit.com.demo.seed;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import survivalkit.com.demo.item.Item;
import survivalkit.com.demo.item.ItemRepository;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ItemRepository repo;

    public DataSeeder(ItemRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;

        repo.saveAll(List.of(
                new Item("Emergency Bivy", "shelter", 240, 60, 7, 0, 8, 0, 0, 0),
                new Item("Water Filter", "water", 90, 35, 0, 9, 0, 0, 0, 0),
                new Item("Lighter", "fire", 20, 3, 0, 0, 0, 7, 0, 0),
                new Item("First Aid Kit", "medical", 180, 25, 0, 0, 0, 0, 8, 0),
                new Item("Headlamp", "navigation", 90, 20, 0, 0, 0, 0, 0, 6)
        ));
    }
}
