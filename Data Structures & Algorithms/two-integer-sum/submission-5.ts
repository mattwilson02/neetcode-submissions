class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const numberMap = new Map<number, number>();

        let firstIndex = null;
        let secondIndex = null;

        for (let i = 0; i < nums.length; i++) {
            if (numberMap.has(target - nums[i])) {
                firstIndex = numberMap.get(target - nums[i]);
                secondIndex = i;
                break;
            }

            numberMap.set(nums[i], i);
        }

        return [firstIndex, secondIndex];
    }
}
