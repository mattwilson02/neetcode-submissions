class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        let newNums = [];
        console.log(newNums);

        for (let i = 0; i < nums.length; i++) {
            if (!newNums.includes(nums[i])) {
                newNums.push(nums[i]);
            } else {
                return true;
            }
            console.log(nums[i]);
        }

        return false;
    }
}
