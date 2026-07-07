import mongoose from "mongoose";
import dotenv from "dotenv";
import { Problem } from "../models/problem.model";

// Load environment variables
dotenv.config();

const DB_URI = process.env.DB_URL || "mongodb://localhost:27017/lc_problem_db";

const problemsData = [
    {
        title: "Two Sum",
        hints: "Hint 1: A brute force approach would be to loop through each element and find if there is another value that equals target - x. This takes O(n^2) time.\nHint 2: To improve this to O(n), we need a way to look up if the complement (target - x) exists in the array quickly.\nHint 3: Can we use a hash map to store the values and their indices as we iterate? For each number, check if its complement exists in the map. If it does, we found the pair!",
        editorial: `### Approach: Hash Table

The optimal approach is to use a hash table (or unordered map) to trade space for speed. By doing this, we can find the complement of the current element in $O(1)$ lookup time.

As we iterate through the array:
1. We calculate the \`complement = target - nums[i]\`.
2. If the complement is already present in our hash table, it means we have found the two numbers that add up to \`target\`. We return their indices.
3. Otherwise, we add the current number \`nums[i]\` and its index \`i\` to the hash table.

### Code Implementation

\`\`\`python
class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hash_map = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in hash_map:
                return [hash_map[complement], i]
            hash_map[num] = i
        return []
\`\`\`

\`\`\`cpp
#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        std::unordered_map<int, int> lookup;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (lookup.count(complement)) {
                return {lookup[complement], i};
            }
            lookup[nums[i]] = i;
        }
        return {};
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | We traverse the list containing $N$ elements exactly once. Each lookup in the table costs only $O(1)$ time. |
| **Space Complexity** | $O(N)$ | The extra space required depends on the number of items stored in the hash table, which stores at most $N$ elements. |`
    },
    {
        title: "Valid Parentheses",
        hints: "Hint 1: Use a stack. When you encounter an opening bracket, push it onto the stack.\nHint 2: When you encounter a closing bracket, check if the stack is empty or if the top of the stack does not match the matching opening bracket. If so, return false.\nHint 3: At the end of the string, the stack must be empty for the string to be valid.",
        editorial: `### Approach: Stack

We can use a stack to keep track of the opening brackets because the last opening bracket we see must match the first closing bracket we encounter.

1. Initialize an empty stack.
2. Iterate through each character in the string.
3. If it is an opening bracket (\`(\`, \`{\`, \`[\`), push it onto the stack.
4. If it is a closing bracket (\`)\`, \`}\`, \`]\`), check the top element of the stack. If the stack is empty or the top element does not match, return \`false\`.
5. Otherwise, pop the matching opening bracket from the stack.
6. After the loop, return \`true\` if the stack is empty, otherwise \`false\`.

### Code Implementation

\`\`\`python
class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {")": "(", "}": "{", "]": "["}
        for char in s:
            if char in mapping:
                top_element = stack.pop() if stack else '#'
                if mapping[char] != top_element:
                    return False
            else:
                stack.append(char)
        return not stack
\`\`\`

\`\`\`cpp
#include <stack>
#include <unordered_map>
#include <string>

class Solution {
public:
    bool isValid(std::string s) {
        std::stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                if (c == ')' && st.top() != '(') return false;
                if (c == '}' && st.top() != '{') return false;
                if (c == ']' && st.top() != '[') return false;
                st.pop();
            }
        }
        return st.empty();
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | We traverse the string of length $N$ exactly once. Stack push and pop operations are $O(1)$. |
| **Space Complexity** | $O(N)$ | In the worst case, the stack will contain all opening brackets, consuming $O(N)$ space. |`
    },
    {
        title: "Merge Two Sorted Lists",
        hints: "Hint 1: Use a dummy node to simplify the creation and linking of the merged list.\nHint 2: Use two pointers to traverse the two lists, comparing the values at each step.\nHint 3: Attach the node with the smaller value to the merged list and move its pointer forward.\nHint 4: Once one of the lists is exhausted, attach the remainder of the other list.",
        editorial: `### Approach: Iterative Two Pointers

We can solve this problem iteratively by maintaining a dummy node that acts as the starting point of the merged list, and a pointer \`tail\` to build the list.

1. Create a \`dummy\` head node and a \`tail\` pointer pointing to it.
2. While both \`list1\` and \`list2\` are not null:
   - Compare the values of the current nodes of \`list1\` and \`list2\`.
   - Point \`tail.next\` to the node with the smaller value.
   - Move the pointer of the selected list forward.
   - Move \`tail\` forward.
3. Once one of the lists is exhausted, append the remaining elements of the non-empty list directly to \`tail.next\`.
4. Return \`dummy.next\` which is the head of the merged sorted list.

### Code Implementation

\`\`\`python
class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        dummy = ListNode(-1)
        tail = dummy
        
        while list1 and list2:
            if list1.val <= list2.val:
                tail.next = list1
                list1 = list1.next
            else:
                tail.next = list2
                list2 = list2.next
            tail = tail.next
            
        tail.next = list1 if list1 else list2
        return dummy.next
\`\`\`

\`\`\`cpp
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy(-1);
        ListNode* tail = &dummy;
        
        while (list1 && list2) {
            if (list1->val <= list2->val) {
                tail->next = list1;
                list1 = list1->next;
            } else {
                tail->next = list2;
                list2 = list2->next;
            }
            tail = tail->next;
        }
        
        tail->next = list1 ? list1 : list2;
        return dummy.next;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N + M)$ | Where $N$ and $M$ are the sizes of the two lists. We iterate at most $N + M$ times. |
| **Space Complexity** | $O(1)$ | No extra memory is allocated; we only rearrange the pointers of existing nodes. |`
    },
    {
        title: "Best Time to Buy and Sell Stock",
        hints: "Hint 1: Keep track of the lowest price you have seen so far as you iterate through the list.\nHint 2: For each price, compute the profit if you sold at this price after buying at the lowest price seen so far.\nHint 3: Update the maximum profit if this profit is greater than the previous maximum.",
        editorial: `### Approach: Single Pass (Greedy / DP)

To maximize the profit, we need to buy at the lowest price and sell at the highest price later.

1. Initialize \`min_price\` to infinity and \`max_profit\` to 0.
2. Loop through each price in the array:
   - Update \`min_price\` to be the minimum of \`min_price\` and the current price.
   - Calculate the potential \`profit\` by subtracting \`min_price\` from the current price.
   - Update \`max_profit\` to be the maximum of \`max_profit\` and the potential profit.
3. Return \`max_profit\`.

### Code Implementation

\`\`\`python
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            if price < min_price:
                min_price = price
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit
\`\`\`

\`\`\`cpp
#include <vector>
#include <algorithm>
#include <climits>

class Solution {
public:
    int maxProfit(std::vector<int>& prices) {
        int min_price = INT_MAX;
        int max_profit = 0;
        for (int price : prices) {
            if (price < min_price) {
                min_price = price;
            } else {
                max_profit = std::max(max_profit, price - min_price);
            }
        }
        return max_profit;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | We traverse the price list of length $N$ exactly once. |
| **Space Complexity** | $O(1)$ | Only constant space is used for variables \`min_price\` and \`max_profit\`. |`
    },
    {
        title: "Valid Anagram",
        hints: "Hint 1: An anagram has the exact same characters with the exact same frequencies.\nHint 2: You can count the frequencies of characters in both strings and compare them.\nHint 3: Can you use a single array of size 26 (for lowercase English letters) to increment for s and decrement for t?",
        editorial: `### Approach: Character Frequency Counter

An anagram must contain the exact same characters with the same counts. A simple and optimal approach is to count the frequency of characters.

1. If the lengths of \`s\` and \`t\` are different, they cannot be anagrams. Return \`false\`.
2. Initialize an array/hash table of size 26 (since we assume lowercase English letters) to store character counts.
3. Iterate through both strings:
   - Increment the index corresponding to the character in \`s\`.
   - Decrement the index corresponding to the character in \`t\`.
4. If all counts in the array are 0 at the end, the strings are anagrams. Return \`true\`. Otherwise, return \`false\`.

### Code Implementation

\`\`\`python
class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for char in s:
            count[char] = count.get(char, 0) + 1
        for char in t:
            if char not in count or count[char] == 0:
                return False
            count[char] -= 1
        return True
\`\`\`

\`\`\`cpp
#include <string>
#include <vector>

class Solution {
public:
    bool isAnagram(std::string s, std::string t) {
        if (s.length() != t.length()) return false;
        std::vector<int> counter(26, 0);
        for (int i = 0; i < s.length(); ++i) {
            counter[s[i] - 'a']++;
            counter[t[i] - 'a']--;
        }
        for (int count : counter) {
            if (count != 0) return false;
        }
        return true;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | Where $N$ is the length of strings. We iterate through the strings once. |
| **Space Complexity** | $O(1)$ | Since the alphabet size is constant (26), the table space is $O(1)$. |`
    },
    {
        title: "Maximum Subarray",
        hints: "Hint 1: A brute force approach calculates the sum of all possible subarrays, which takes O(n^2) time.\nHint 2: Try to solve it dynamically. For each element, what is the maximum subarray ending at that element?\nHint 3: Kadane's Algorithm: At each index, you can either add the element to the current subarray sum, or start a new subarray from this element.",
        editorial: `### Approach: Kadane's Algorithm (Dynamic Programming)

Kadane's algorithm is a greedy/dynamic programming approach used to find the maximum sum of a contiguous subarray in linear time.

1. Maintain two variables: \`current_sum\` (maximum sum ending at current position) and \`max_sum\` (overall maximum sum found so far).
2. Initialize both to the first element of the array.
3. Iterate from the second element:
   - Update \`current_sum = max(num, current_sum + num)\`. This decides whether to extend the current subarray or start a new one.
   - Update \`max_sum = max(max_sum, current_sum)\`.
4. Return \`max_sum\`.

### Code Implementation

\`\`\`python
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        max_sum = nums[0]
        current_sum = nums[0]
        for num in nums[1:]:
            current_sum = max(num, current_sum + num)
            max_sum = max(max_sum, current_sum)
        return max_sum
\`\`\`

\`\`\`cpp
#include <vector>
#include <algorithm>

class Solution {
public:
    int maxSubArray(std::vector<int>& nums) {
        int max_sum = nums[0];
        int current_sum = nums[0];
        for (size_t i = 1; i < nums.size(); ++i) {
            current_sum = std::max(nums[i], current_sum + nums[i]);
            max_sum = std::max(max_sum, current_sum);
        }
        return max_sum;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | We iterate through the array of length $N$ exactly once. |
| **Space Complexity** | $O(1)$ | Only constant space is used for tracking \`current_sum\` and \`max_sum\`. |`
    },
    {
        title: "Longest Substring Without Repeating Characters",
        hints: "Hint 1: Use a sliding window approach with two pointers (left and right) representing the current substring.\nHint 2: Keep track of the characters in the current window using a hash set.\nHint 3: Move the right pointer to expand the window. If the character already exists in the set, move the left pointer forward until the duplicate is removed.",
        editorial: `### Approach: Sliding Window

We can solve this problem in $O(N)$ time using a sliding window. We maintain a window \`[left, right]\` of characters without duplicates.

1. Use a hash set to keep track of unique characters currently in the window.
2. Use a \`left\` pointer starting at 0, and a \`right\` pointer traversing the string.
3. For each character \`s[right]\`:
   - If \`s[right]\` is in the set, remove \`s[left]\` from the set and increment \`left\` until \`s[right]\` is no longer in the set.
   - Add \`s[right]\` to the set.
   - Calculate the length of the window (\`right - left + 1\`) and update \`max_len\`.
4. Return \`max_len\`.

### Code Implementation

\`\`\`python
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        char_set = set()
        left = 0
        max_len = 0
        for right in range(len(s)):
            while s[right] in char_set:
                char_set.remove(s[left])
                left += 1
            char_set.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len
\`\`\`

\`\`\`cpp
#include <string>
#include <unordered_set>
#include <algorithm>

class Solution {
public:
    int lengthOfLongestSubstring(std::string s) {
        std::unordered_set<char> char_set;
        int left = 0, max_len = 0;
        for (int right = 0; right < s.length(); ++right) {
            while (char_set.count(s[right])) {
                char_set.erase(s[left]);
                left++;
            }
            char_set.insert(s[right]);
            max_len = std::max(max_len, right - left + 1);
        }
        return max_len;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | Each character is visited at most twice (once by right, once by left). |
| **Space Complexity** | $O(\min(M, K))$ | Set size is bounded by the string size $M$ or alphabet size $K$ (e.g. 128 ASCII). |`
    },
    {
        title: "Container With Most Water",
        hints: "Hint 1: Start with two pointers at the extreme ends of the array.\nHint 2: The area of water is bounded by the shorter line, and the width is the distance between pointers.\nHint 3: To potentially find a larger area, move the pointer that points to the shorter line inward.",
        editorial: `### Approach: Two Pointers

The area of the container is defined by:
$$\\text{Area} = \\min(height[L], height[R]) \\times (R - L)$$

Using a two-pointer approach starting at the extremes $L = 0$ and $R = n - 1$:
1. Compute the area and update the maximum area.
2. To find a larger area, we must try to increase the height of the container. Since the area is bounded by the shorter line, moving the pointer pointing to the taller line inward cannot increase the area (the width decreases, and the height is still bounded by the shorter line).
3. Therefore, we always move the pointer pointing to the shorter line inward.
4. Repeat until the pointers meet.

### Code Implementation

\`\`\`python
class Solution:
    def maxArea(self, height: List[int]) -> int:
        left, right = 0, len(height) - 1
        max_val = 0
        while left < right:
            current_height = min(height[left], height[right])
            max_val = max(max_val, current_height * (right - left))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_val
\`\`\`

\`\`\`cpp
#include <vector>
#include <algorithm>

class Solution {
public:
    int maxArea(std::vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int max_val = 0;
        while (left < right) {
            int current_height = std::min(height[left], height[right]);
            max_val = std::max(max_val, current_height * (right - left));
            if (height[left] < height[right]) {
                left++;
            } else {
                right--;
            }
        }
        return max_val;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N)$ | Single pass from outside to inside. |
| **Space Complexity** | $O(1)$ | Only constant space is used for pointers. |`
    },
    {
        title: "Three Sum",
        hints: "Hint 1: Sorting the array makes it easier to skip duplicate elements and use two pointers.\nHint 2: Loop through the array, fixing the first element. Then use two pointers (left and right) for the remaining elements.\nHint 3: If the sum is zero, add the triplet. If sum is less than zero, move left pointer right. If sum is greater than zero, move right pointer left.\nHint 4: Make sure to skip duplicate values for the first element, left pointer, and right pointer to avoid duplicate triplets.",
        editorial: `### Approach: Sort + Two Pointers

Sorting the array lets us solve this problem in $O(N^2)$ time and easily skip duplicates.

1. Sort the input array.
2. Iterate through the array. For each element at index \`i\` (which represents the first element of our triplet):
   - If \`nums[i] > 0\`, break early (since the array is sorted, remaining elements will be greater than 0, making the sum positive).
   - If \`i > 0\` and \`nums[i] == nums[i - 1]\`, skip to avoid duplicates.
   - Set \`left = i + 1\` and \`right = len(nums) - 1\`.
   - While \`left < right\`:
     - Calculate the sum \`s = nums[i] + nums[left] + nums[right]\`.
     - If \`s < 0\`, increment \`left\`.
     - If \`s > 0\`, decrement \`right\`.
     - If \`s == 0\`, we found a triplet! Record it, increment \`left\`, decrement \`right\`. Skip duplicate values of \`nums[left]\` and \`nums[right]\`.

### Code Implementation

\`\`\`python
class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        res = []
        for i in range(len(nums) - 2):
            if nums[i] > 0:
                break
            if i > 0 and nums[i] == nums[i-1]:
                continue
            left, right = i + 1, len(nums) - 1
            while left < right:
                total = nums[i] + nums[left] + nums[right]
                if total < 0:
                    left += 1
                elif total > 0:
                    right -= 1
                else:
                    res.append([nums[i], nums[left], nums[right]])
                    while left < right and nums[left] == nums[left+1]:
                        left += 1
                    while left < right and nums[right] == nums[right-1]:
                        right -= 1
                    left += 1
                    right -= 1
        return res
\`\`\`

\`\`\`cpp
#include <vector>
#include <algorithm>

class Solution {
public:
    std::vector<std::vector<int>> threeSum(std::vector<int>& nums) {
        std::vector<std::vector<int>> res;
        std::sort(nums.begin(), nums.end());
        for (int i = 0; i < (int)nums.size() - 2; ++i) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int left = i + 1, right = nums.size() - 1;
            while (left < right) {
                int total = nums[i] + nums[left] + nums[right];
                if (total < 0) {
                    left++;
                } else if (total > 0) {
                    right--;
                  } else {
                      res.push_back({nums[i], nums[left], nums[right]});
                      while (left < right && nums[left] == nums[left + 1]) left++;
                      while (left < right && nums[right] == nums[right - 1]) right--;
                      left++;
                      right--;
                  }
              }
          }
          return res;
      }
  };
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(N^2)$ | Sorting takes $O(N \\log N)$. The outer loop runs $N$ times, and the two-pointer inner search takes $O(N)$, resulting in $O(N^2)$. |
| **Space Complexity** | $O(\\log N)$ or $O(N)$ | Depending on the sorting algorithm implementation. |`
    },
    {
        title: "Median of Two Sorted Arrays",
        hints: "Hint 1: A simple approach is to merge the two arrays, which takes O(n + m) time. But the problem asks for O(log(n + m)).\nHint 2: Since we need O(log(n + m)), we should think of binary search.\nHint 3: Partition the two arrays into two halves such that the left half contains the same number of elements as the right half (or one more), and every element in the left half is less than or equal to every element in the right half.\nHint 4: Use binary search on the smaller array to find the correct partition point.",
        editorial: `### Approach: Binary Search on Partitions

To solve this in $O(\\log(\\min(M, N)))$ time, we use binary search to partition the two arrays.

We want to partition \`A\` and \`B\` into two halves:
$$\\text{Left Half} \\quad \\big| \\quad \\text{Right Half}$$
such that:
1. $\\text{len(Left Half)} = \\text{len(Right Half)}$
2. $\\max(\\text{Left Half}) \\le \\min(\\text{Right Half})$

Let's binary search the partition index \`i\` in \`A\` (where $A$ is the smaller array to ensure $O(\\log(\\min(M, N)))$):
- Partition index \`j\` in \`B\` is computed as $\\frac{M + N + 1}{2} - i$.
- Let $L_1 = A[i-1]$ and $R_1 = A[i]$.
- Let $L_2 = B[j-1]$ and $R_2 = B[j]$.
- If $L_1 \\le R_2$ and $L_2 \\le R_1$, we found the correct partition!
  - If $M+N$ is odd, the median is $\\max(L_1, L_2)$.
  - If $M+N$ is even, the median is $\\frac{\\max(L_1, L_2) + \\min(R_1, R_2)}{2.0}$.
- If $L_1 > R_2$, we partitioned too far right in \`A\`, so move the search range left.
- If $L_2 > R_1$, we partitioned too far left in \`A\`, so move the search range right.

### Code Implementation

\`\`\`python
class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        A, B = nums1, nums2
        if len(A) > len(B):
            A, B = B, A
            
        total = len(A) + len(B)
        half = (total + 1) // 2
        
        l, r = 0, len(A)
        while l <= r:
            i = (l + r) // 2
            j = half - i
            
            A_left = A[i - 1] if i > 0 else float("-inf")
            A_right = A[i] if i < len(A) else float("inf")
            B_left = B[j - 1] if j > 0 else float("-inf")
            B_right = B[j] if j < len(B) else float("inf")
            
            if A_left <= B_right and B_left <= A_right:
                if total % 2:
                    return max(A_left, B_left)
                return (max(A_left, B_left) + min(A_right, B_right)) / 2
            elif A_left > B_right:
                r = i - 1
            else:
                l = i + 1
\`\`\`

\`\`\`cpp
#include <vector>
#include <algorithm>
#include <climits>

class Solution {
public:
    double findMedianSortedArrays(std::vector<int>& nums1, std::vector<int>& nums2) {
        if (nums1.size() > nums2.size()) {
            return findMedianSortedArrays(nums2, nums1);
        }
        
        int m = nums1.size();
        int n = nums2.size();
        int left = 0, right = m;
        
        while (left <= right) {
            int i = (left + right) / 2;
            int j = (m + n + 1) / 2 - i;
            
            int maxLeftA = (i == 0) ? INT_MIN : nums1[i - 1];
            int minRightA = (i == m) ? INT_MAX : nums1[i];
            
            int maxLeftB = (j == 0) ? INT_MIN : nums2[j - 1];
            int minRightB = (j == n) ? INT_MAX : nums2[j];
            
            if (maxLeftA <= minRightB && maxLeftB <= minRightA) {
                if ((m + n) % 2 != 0) {
                    return std::max(maxLeftA, maxLeftB);
                }
                return (std::max(maxLeftA, maxLeftB) + std::min(minRightA, minRightB)) / 2.0;
            } else if (maxLeftA > minRightB) {
                right = i - 1;
            } else {
                left = i + 1;
            }
        }
        return 0.0;
    }
};
\`\`\`

### Complexity Analysis

| Complexity | Value | Details |
| --- | --- | --- |
| **Time Complexity** | $O(\\log(\\min(M, N)))$ | Binary search range is halved each step on the smaller array. |
| **Space Complexity** | $O(1)$ | No extra memory is allocated. |`
    }
];

async function seed() {
    try {
        console.log("Connecting to MongoDB at:", DB_URI);
        await mongoose.connect(DB_URI);
        console.log("Connected successfully!");

        for (const data of problemsData) {
            console.log(`Updating problem: "${data.title}"...`);
            const result = await Problem.findOneAndUpdate(
                { title: data.title },
                { 
                    $set: { 
                        hints: data.hints,
                        editorial: data.editorial 
                    } 
                },
                { new: true }
            );
            if (result) {
                console.log(`Successfully updated "${data.title}"`);
            } else {
                console.warn(`Problem "${data.title}" not found in database.`);
            }
        }

        console.log("All updates complete!");
    } catch (error) {
        console.error("Error seeding problems:", error);
    } finally {
        await mongoose.disconnect();
        console.log("Disconnected from MongoDB.");
    }
}

seed();
