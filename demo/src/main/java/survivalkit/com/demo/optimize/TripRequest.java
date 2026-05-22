package survivalkit.com.demo.optimize;

public class TripRequest {
    private int maxWeightG;
    private double maxBudget;   // set 0 to ignore budget
    private int tempLowF;
    private int durationDays;
    private String environment; // "mountain","desert","forest","winter"

    public TripRequest() {}

    public int getMaxWeightG() { return maxWeightG; }
    public void setMaxWeightG(int maxWeightG) { this.maxWeightG = maxWeightG; }

    public double getMaxBudget() { return maxBudget; }
    public void setMaxBudget(double maxBudget) { this.maxBudget = maxBudget; }

    public int getTempLowF() { return tempLowF; }
    public void setTempLowF(int tempLowF) { this.tempLowF = tempLowF; }

    public int getDurationDays() { return durationDays; }
    public void setDurationDays(int durationDays) { this.durationDays = durationDays; }

    public String getEnvironment() { return environment; }
    public void setEnvironment(String environment) { this.environment = environment; }
}
