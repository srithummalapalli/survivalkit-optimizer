package survivalkit.com.demo.item;

import jakarta.persistence.*;

@Entity
@Table(name = "items")
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String category; // shelter, water, fire, medical, navigation, food

    private int weightG;     // grams
    private double cost;     // dollars

    // simple utility scores 0–10 (MVP)
    private int warmth;
    private int water;
    private int shelter;
    private int fire;
    private int medical;
    private int navigation;

    public Item() {}

    public Item(String name, String category, int weightG, double cost,
                int warmth, int water, int shelter, int fire, int medical, int navigation) {
        this.name = name;
        this.category = category;
        this.weightG = weightG;
        this.cost = cost;
        this.warmth = warmth;
        this.water = water;
        this.shelter = shelter;
        this.fire = fire;
        this.medical = medical;
        this.navigation = navigation;
    }

    // Getters/Setters (generate in VS Code or paste below)

    public Long getId() { return id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public int getWeightG() { return weightG; }
    public void setWeightG(int weightG) { this.weightG = weightG; }

    public double getCost() { return cost; }
    public void setCost(double cost) { this.cost = cost; }

    public int getWarmth() { return warmth; }
    public void setWarmth(int warmth) { this.warmth = warmth; }

    public int getWater() { return water; }
    public void setWater(int water) { this.water = water; }

    public int getShelter() { return shelter; }
    public void setShelter(int shelter) { this.shelter = shelter; }

    public int getFire() { return fire; }
    public void setFire(int fire) { this.fire = fire; }

    public int getMedical() { return medical; }
    public void setMedical(int medical) { this.medical = medical; }

    public int getNavigation() { return navigation; }
    public void setNavigation(int navigation) { this.navigation = navigation; }
}
