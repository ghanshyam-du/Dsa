/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
   let set = new Set();
   let maxL = 0;
   let left = 0;

   //let's create the first window

   for(let right = 0; right < s.length; right++){
    let current = s[right];

    while(set.has(current)){
        set.delete(s[left]);
        left++;
    }

    set.add(current);
    let count = right - left + 1;
    maxL = Math.max(maxL, count);
   }

   return maxL;
};