
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {

    let map = new Map();

    let left = 0;
    let maxFrequency = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        let currentChar = s[right];

        // Step 1: Update frequency of currentChar
        map.set(currentChar, (map.get(currentChar) || 0) + 1);



        // Step 2: Update maxFrequency
        maxFrequency = Math.max(maxFrequency, map.get(currentChar));


        // Step 3: Shrink window if replacements exceed k
         
        while((right - left + 1) - maxFrequency > k){
            let outgoing = s[left];

            map.set(outgoing, map.get(outgoing) - 1);
            left++;
        }

        // Step 4: Update maxLength
        let windowLength = right - left + 1;
        maxLength = Math.max(maxLength, windowLength);

    }

    return maxLength;
};
