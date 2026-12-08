/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
    let map = new Map();
    let left = 0;
    let maxFreq = 0;
    let maxLen = 0;

    for(let right = 0; right < nums.length; right++){
        let current = nums[right];

        //lets add the element in the map and count it's frequency 

        map.set(current, (map.get(current) || 0) + 1);

        while(map.get(0) > k){
            let outgoing = nums[left];
            map.set(outgoing, map.get(outgoing) - 1);
            left++;
        }
        let windowFreq = right - left + 1;

        maxLen = Math.max(maxLen, windowFreq);
    }
    return maxLen;
};