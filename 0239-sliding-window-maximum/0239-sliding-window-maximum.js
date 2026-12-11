/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {
    let result = [];
    let dequeu = [];
    let head = 0;

    for(let right = 0; right < nums.length; right++){

        while(head < dequeu.length && dequeu[head] <= right - k){
            head++;
        }


        while(head < dequeu.length && nums[dequeu[dequeu.length - 1]] <= nums[right]){
            dequeu.pop();
        }

        dequeu.push(right);

        if(right >= k - 1){
            result.push(nums[dequeu[head]]);
        }
    }
    return result;
};