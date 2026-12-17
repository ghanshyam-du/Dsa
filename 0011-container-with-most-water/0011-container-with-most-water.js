/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
    let left = 0;
    let right = height.length - 1;

    let ans = 0;

    while (left < right) {
        let maxi = 0;

        if (height[left] > height[right]) {
            maxi = height[right] * Math.abs(left - right);
            right--;
        }
        else {
            maxi = height[left] * Math.abs(left - right);
            left++;
        }
        ans = Math.max(ans, maxi);

    }

    return ans;

};
