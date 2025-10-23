import java.util.*;
public class TrappingRainWater {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = height.length;
        int[] leftMax = new int[height.length];
        int[] rightMax = new int[height.length];
        leftMax[0]=rightMax[0];

        for (int i=1;i<height.length;i++){
            leftMax = Math.max(leftMax[i-1],height[i]);
        }
        rightMax[n-1] = height[n-1];
        for(int i)
    }
}
