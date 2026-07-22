class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        if (strs.length === 0) {
            return [];
        }

        let folder = {};

        for (let str of strs) {
            const key = str.split("").sort();

            if (!folder[key]) {
                folder[key] = [];
            }

            folder[key].push(str);
        }
        return Object.values(folder);
    }
}
