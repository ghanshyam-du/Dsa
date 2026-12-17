/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let left = 0;
    let right = nums.length - 1;
    let ans = [];
    let n = nums.length;

    for(let i = n - 1; i >= 0; i--){
        if(Math.abs(nums[left]) > Math.abs(nums[right])){
            ans[i] = nums[left] * nums[left];
            left++;
        }
        else{
            ans[i] =  nums[right] * nums[right];
            right--;
        }
    }
    return ans;
};