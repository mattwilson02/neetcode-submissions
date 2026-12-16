class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let numsSet = new Set<number>();

        for (let i = 0; i < nums.length; i++) {
            if (!numsSet.has(nums[i])) {
                numsSet.add(nums[i]);
            } else {
                return true;
            }
            //     if (!newNums.includes(nums[i])) {
            //         newNums.push(nums[i]);
            //     } else {
            //         return true;
            //     }
        }

        return false;
    }
}
