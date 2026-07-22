class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        if (nums.length === 0) return [];

        const counts = new Map();

        for (let num of nums) {
            counts.set(num, (counts.get(num) || 0) + 1);
        }

        const bucket = Array.from({ length: nums.length + 1 }, () => []);

        for (const [num, frequency] of counts) {
            bucket[frequency].push(num);
        }

        let result = [];

        for (let i = bucket.length - 1; i >= 0; i--) {
            if (bucket[i].length > 0) {
                for (let num of bucket[i]) {
                    result.push(num);
                    if (result.length === k) {
                        return result;
                    }
                }
            }
        }
        return result;
    }
}
