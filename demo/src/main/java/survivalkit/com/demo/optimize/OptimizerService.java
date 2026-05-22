package survivalkit.com.demo.optimize;

import org.springframework.stereotype.Service;
import survivalkit.com.demo.item.Item;
import survivalkit.com.demo.item.ItemRepository;

import java.util.*;

@Service
public class OptimizerService {

    private final ItemRepository repo;

    public OptimizerService(ItemRepository repo) {
        this.repo = repo;
    }

    public LoadoutResponse optimize(TripRequest req) {
        List<Item> all = repo.findAll();

        // score each item for this trip
        Map<Long, Double> score = new HashMap<>();
        for (Item i : all) score.put(i.getId(), tripScore(i, req));

        // sort by score/weight
        all.sort((a, b) -> Double.compare(
                score.get(b.getId()) / Math.max(1, b.getWeightG()),
                score.get(a.getId()) / Math.max(1, a.getWeightG())
        ));

        List<Item> chosen = new ArrayList<>();
        int weight = 0;
        double cost = 0;

        for (Item i : all) {
            int nw = weight + i.getWeightG();
            double nc = cost + i.getCost();

            if (nw > req.getMaxWeightG()) continue;
            if (req.getMaxBudget() > 0 && nc > req.getMaxBudget()) continue;

            chosen.add(i);
            weight = nw;
            cost = nc;
        }

        int warmth=0, water=0, shelter=0, fire=0, medical=0, navigation=0;
        for (Item i : chosen) {
            warmth += i.getWarmth();
            water += i.getWater();
            shelter += i.getShelter();
            fire += i.getFire();
            medical += i.getMedical();
            navigation += i.getNavigation();
        }

        List<String> warnings = new ArrayList<>();
        int risk = 0;

        risk += missing("shelter", shelter, 6, warnings);
        risk += missing("water", water, 6, warnings);
        risk += missing("fire", fire, 4, warnings);
        risk += missing("medical", medical, 4, warnings);
        risk += missing("navigation", navigation, 4, warnings);

        if (req.getTempLowF() <= 32 && warmth < 6) {
            risk += 15;
            warnings.add("Cold weather: warmth coverage may be too low for freezing temps.");
        }

        risk = Math.max(0, Math.min(100, risk));

        List<String> explanations = new ArrayList<>();

        if (req.getTempLowF() <= 32) {
            explanations.add("Cold temperatures increased the importance of warmth and shelter.");
        }

        if (req.getDurationDays() >= 2) {
            explanations.add("Longer trip duration increased the importance of water and shelter coverage.");
        }

        String env = req.getEnvironment() == null ? "" : req.getEnvironment().toLowerCase();
        if (env.contains("desert")) {
            explanations.add("Desert conditions increased the priority of water-related gear.");
        }
        if (env.contains("mountain")) {
            explanations.add("Mountain conditions increased the priority of shelter and navigation.");
        }
        if (env.contains("snow") || env.contains("winter")) {
            explanations.add("Snow/winter conditions increased the priority of warmth and fire.");
        }

        for (Item i : chosen) {
            if (i.getWater() >= 7) {
                explanations.add(i.getName() + " was selected because it provides strong water coverage.");
            }
            if (i.getShelter() >= 7) {
                explanations.add(i.getName() + " was selected because it provides strong shelter coverage.");
            }
            if (i.getWarmth() >= 6) {
                explanations.add(i.getName() + " was selected because it improves warmth for colder conditions.");
            }
            if (i.getMedical() >= 6) {
                explanations.add(i.getName() + " was selected because it improves medical preparedness.");
            }
            if (i.getNavigation() >= 5) {
                explanations.add(i.getName() + " was selected because it improves navigation safety.");
            }
            if (i.getFire() >= 5) {
                explanations.add(i.getName() + " was selected because it improves fire-starting capability.");
            }
        }

       return new LoadoutResponse(
            chosen, weight, cost,
            warmth, water, shelter, fire, medical, navigation,
            risk, warnings, explanations
        );
    }

    private double tripScore(Item i, TripRequest req) {
        double v = 0;
        v += i.getShelter() * 2.0;
        v += i.getWater() * 2.0;
        v += i.getMedical() * 1.5;
        v += i.getFire() * 1.2;
        v += i.getNavigation() * 1.0;

        if (req.getTempLowF() <= 32) v += i.getWarmth() * 2.5;
        else v += i.getWarmth() * 1.0;

        if (req.getDurationDays() >= 2) v += i.getWater() * 0.8 + i.getShelter() * 0.6;

        String env = req.getEnvironment() == null ? "" : req.getEnvironment().toLowerCase();
        if (env.contains("winter")) v += i.getWarmth() * 0.8 + i.getFire() * 0.3;
        if (env.contains("desert")) v += i.getWater() * 0.7;
        if (env.contains("mountain")) v += i.getShelter() * 0.4;

        return v;
    }

    private int missing(String name, int score, int need, List<String> warnings) {
        if (score >= need) return 0;
        warnings.add("Low " + name + " coverage (" + score + "/" + need + ").");
        return (need - score) * 6;
    }
}
