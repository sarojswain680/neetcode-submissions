class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        if (nums.length === 0) {
            return [];
        }

        let seen = new Map();

        for (let i = 0; i < nums.length; i++) {
            const currentNum = nums[i];
            const targetNum = target - currentNum;

            if (seen.has(targetNum)) {
                return [i, seen.get(targetNum)];
            }
            seen.set(currentNum, i);
        }
        return [];
    }
}
