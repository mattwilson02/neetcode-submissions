class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums: number[], k: number): number[] {
        const numberCount = new Map<number, number>();

        for (let i = 0; i < nums.length; i++) {
            numberCount.set(nums[i], numberCount.get(nums[i]) ? numberCount.get(nums[i]) + 1 : 1);
        }

        const sortedByDescending = Array.from(numberCount.entries())
            .sort((a, b) => {
                return b[1] - a[1];
            })
            .slice(0, k)
            .map((obj) => obj[0]);

        return sortedByDescending;
    }
}
