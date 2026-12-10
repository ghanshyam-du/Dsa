/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var numSubarrayProductLessThanK = function(nums, k) {
    if(k <= 1) return 0;

    let prod = 1;
    let left = 0;
    let cnt = 0;
    
    for(let right = 0; right < nums.length; right++){
        let crntEle = nums[right];
        prod *= nums[right];


        while(prod >= k){
            prod /= nums[left];
            left++;
        }

        cnt += right - left + 1;


    }
    return cnt;
};