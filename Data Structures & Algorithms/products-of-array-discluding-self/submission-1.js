class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const n = nums.length;

        const out =  new Array(n).fill(1);

        let prefix = 1;

        // from left to right

        for(let i = 0 ; i < n ; i++){

            out[i]= prefix;

            prefix *= nums[i];
        }

        let suffix = 1;

        // from right to left

        for( let i = n - 1 ; i >= 0; i--){

            out[i] *= suffix;

            suffix *= nums[i]

        }

        return out;
    }
}
