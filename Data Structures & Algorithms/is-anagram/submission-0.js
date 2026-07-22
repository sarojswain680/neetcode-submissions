class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {
            return false;
        }

        const charCount = new Array(26).fill(0);
        const baseCodeChar = "a".charCodeAt(0);

        for (let i = 0; i < s.length; i++) {
            charCount[s.charCodeAt(i) - baseCodeChar]++;
            charCount[t.charCodeAt(i) - baseCodeChar]--;
        }

        for (let k = 0; k < 26; k++) {
            if (charCount[k] !== 0) {
                return false;
            }
        }
        return true;
    }
}
