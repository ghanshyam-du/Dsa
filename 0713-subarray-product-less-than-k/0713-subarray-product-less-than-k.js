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

    for(let first = 0; first < nums.length; first++){
        let crnt = nums[first];
        prod *= crnt;
        // cnt++;

        while( prod >= k){
            prod /= nums[left];
           
            left++;
            
        }
        cnt += first - left + 1;
      
    }
    return cnt;
};