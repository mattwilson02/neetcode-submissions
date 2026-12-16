class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        for (let i = 0; i < nums.length; i++) {
            const reducedArray = nums.slice(0, i);

            if (reducedArray.includes(nums[i])) {
                return true;
            }
        }

        return false;
    }
}
