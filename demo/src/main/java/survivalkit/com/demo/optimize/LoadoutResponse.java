package survivalkit.com.demo.optimize;

import survivalkit.com.demo.item.Item;
import java.util.List;

public class LoadoutResponse {
    private List<Item> items;
    private List<String> explanations;
    private int totalWeightG;
    private double totalCost;

    private int warmth, water, shelter, fire, medical, navigation;
    private int riskScore;
    private List<String> warnings;

    public LoadoutResponse() {}

    public LoadoutResponse(List<Item> items, int totalWeightG, double totalCost,
                    int warmth, int water, int shelter, int fire, int medical, int navigation,
                    int riskScore, List<String> warnings, List<String> explanations) {
        this.items = items;
        this.totalWeightG = totalWeightG;
        this.totalCost = totalCost;
        this.warmth = warmth;
        this.water = water;
        this.shelter = shelter;
        this.fire = fire;
        this.medical = medical;
        this.navigation = navigation;
        this.riskScore = riskScore;
        this.warnings = warnings;
        this.explanations = explanations;
    }

    public List<Item> getItems() { return items; }
    public int getTotalWeightG() { return totalWeightG; }
    public double getTotalCost() { return totalCost; }

    public int getWarmth() { return warmth; }
    public int getWater() { return water; }
    public int getShelter() { return shelter; }
    public int getFire() { return fire; }
    public int getMedical() { return medical; }
    public int getNavigation() { return navigation; }
    public List<String> getExplanations() { return explanations; }

    public int getRiskScore() { return riskScore; }
    public List<String> getWarnings() { return warnings; }
}
