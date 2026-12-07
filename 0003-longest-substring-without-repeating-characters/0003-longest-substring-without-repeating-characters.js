/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    let set = new Set();

    let left = 0;
    let maxLength = 0;

    for(let right = 0; right < s.length; right++){
        let currentEle = s[right];
        
        while(set.has(currentEle)){
            set.delete(s[left])
            left++;
        }

        set.add(currentEle);

        let currentWindowLength = right - left + 1;

        maxLength = Math.max(maxLength, currentWindowLength);
    }

    return maxLength;
};