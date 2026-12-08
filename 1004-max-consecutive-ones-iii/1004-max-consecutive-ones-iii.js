/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestOnes = function(nums, k) {
   let zeroCnt = 0;
   let left = 0;
   let maxL = 0;

   for(let right = 0; right < nums.length; right++){
      
      if(nums[right] === 0){
        zeroCnt++;
      }

      while(zeroCnt > k){

        if(nums[left] === 0){
          zeroCnt--;
        }
        left++;
      }
      
      let windowLen = right - left + 1;
      maxL = Math.max(maxL, windowLen);

   }
   return maxL;
};