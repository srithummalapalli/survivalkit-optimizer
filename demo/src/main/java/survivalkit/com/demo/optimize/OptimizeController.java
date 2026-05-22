package survivalkit.com.demo.optimize;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class OptimizeController {

    private final OptimizerService service;

    public OptimizeController(OptimizerService service) {
        this.service = service;
    }

    @PostMapping("/optimize")
    public LoadoutResponse optimize(@RequestBody TripRequest req) {
        return service.optimize(req);
    }
}
