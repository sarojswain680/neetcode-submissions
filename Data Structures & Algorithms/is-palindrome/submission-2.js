class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let l = 0;
        let r = s.length - 1;


        while (l < r) {
            while (l < r && !isAlphNum(s[l])) l++;
            while (l < r && !isAlphNum(s[r])) r--;

            if (s[l].toLowerCase() !== s[r].toLowerCase()) return false;

            l++;
            r--;

        }
        return true;
    }


}

function isAlphNum(ch) {

    const code = ch.charCodeAt(0);

    return (code >= 48 && code <= 57) ||   // 0-9
        (code >= 97 && code <= 122) ||  // a-z
        (code >= 65 && code <= 90);
}