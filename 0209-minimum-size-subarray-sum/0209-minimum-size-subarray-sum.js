/**
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    let minL = Infinity;
    let left = 0;
    sum = 0;
    for(let right = 0; right < nums.length; right++){
        let crntEle = nums[right];
        sum += crntEle;
        // let mini = right - left + 1;

        while(sum >= target){
            let mini = right - left + 1;
            sum = sum - nums[left];
            left++;
            minL = Math.min(minL, mini);
        }
        // minL = Math.min(minL, mini);
    }

    return minL === Infinity ? 0 : minL;
};