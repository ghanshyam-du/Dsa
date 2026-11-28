/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function (nums, k) {
   let slidingWindowSum = 0;

   for(let i = 0; i< k ;i++){
    slidingWindowSum += nums[i];
   }

   let maxSum = slidingWindowSum;

   for(let i = k; i< nums.length; i++){
    slidingWindowSum += nums[i] - nums[i - k];

    maxSum = Math.max(slidingWindowSum, maxSum);
   }

   return maxSum/k;
   
};