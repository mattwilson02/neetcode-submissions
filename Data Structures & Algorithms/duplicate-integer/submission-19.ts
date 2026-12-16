class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        // let newNums = [];

        for (let i = 0; i < nums.length; i++) {
            const reducedArray = nums.slice(0, i)

            if (reducedArray.includes(nums[i])) {
                return true
            } 
            // if (!newNums.includes(nums[i])) {
            //     newNums.push(nums[i]);
            // } else {
            //     return true;
            // }
        }

        return false;
    }
}
