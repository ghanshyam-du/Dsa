/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {

    let ans = [];

    // Step 1: Sort the array
    nums.sort((a, b) => a - b);

    // Step 2: Fix one element
    for (let i = 0; i < nums.length - 2; i++) {

        // Skip duplicate values for i
        if (i > 0 && nums[i] === nums[i - 1]) {
            continue;
        }

        let left = i + 1;
        let right = nums.length - 1;

        // Step 3: Find the other two numbers
        while (left < right) {

            let sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {

                ans.push([nums[i], nums[left], nums[right]]);

                left++;
                right--;

                // Skip duplicate values for left
                while (left < right && nums[left] === nums[left - 1]) {
                    left++;
                }

                // Skip duplicate values for right
                while (left < right && nums[right] === nums[right + 1]) {
                    right--;
                }

            } else if (sum < 0) {

                left++;

            } else {

                right--;
            }
        }
    }

    return ans;
};