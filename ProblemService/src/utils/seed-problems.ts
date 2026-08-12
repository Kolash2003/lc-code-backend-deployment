import mongoose from "mongoose";
import dotenv from "dotenv";
import { Problem } from "../models/problem.model";

dotenv.config();

const MONGO_URI = (process.env.MONGODB_URI || "mongodb://localhost:27017") + "/lc_problem_db";

const problemsData = [
  {
    title: "Two Sum",
    description: `<p>Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.</p>
<p>You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.</p>
<p>You can return the answer in any order.</p>`,
    difficulty: "easy",
    testcases: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
      { input: "nums = [3,3], target = 6", output: "[0,1]" }
    ],
    tags: ["array", "hash-table"],
    constraints: "<ul><li><code>2 <= nums.length <= 10<sup>4</sup></code></li><li><code>-10<sup>9</sup> <= nums[i] <= 10<sup>9</sup></code></li><li><code>-10<sup>9</sup> <= target <= 10<sup>9</sup></code></li><li><strong>Only one valid answer exists.</strong></li></ul>",
    hints: `Hint 1: A brute force approach would be to loop through each element and find if there is another value that equals target - x. This takes O(n^2) time.
Hint 2: To improve this to O(n), we need a way to look up if the complement (target - x) exists in the array quickly.
Hint 3: Can we use a hash map to store the values and their indices as we iterate? For each number, check if its complement exists in the map. If it does, we found the pair!`,
    editorial: `### Approach: Hash Table

The optimal approach is to use a hash table (or unordered map) to trade space for speed.

As we iterate through the array:
1. Calculate \`complement = target - nums[i]\`
2. If the complement is in the hash table, return the indices.
3. Otherwise, add \`nums[i]\` and its index to the hash table.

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

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(N) |`,
    examples: {
      "Example 1": { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]." },
      "Example 2": { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "" },
      "Example 3": { input: "nums = [3,3], target = 6", output: "[0,1]", explanation: "" }
    },
    codeSnippets: {
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        `,
      javascript: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
};`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def twoSum(self, nums: List[int], target: int) -> List[int]:
        hash_map = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in hash_map:
                return [hash_map[complement], i]
            hash_map[num] = i
        return []`,
      javascript: `var twoSum = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        map.set(nums[i], i);
    }
    return [];
};`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> map;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (map.count(complement)) {
                return {map[complement], i};
            }
            map[nums[i]] = i;
        }
        return {};
    }
};`
    }
  },
  {
    title: "Valid Parentheses",
    description: `<p>Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.</p>
<p>An input string is valid if:</p>
<ol>
<li>Open brackets must be closed by the same type of brackets.</li>
<li>Open brackets must be closed in the correct order.</li>
<li>Every close bracket has a corresponding open bracket of the same type.</li>
</ol>`,
    difficulty: "easy",
    testcases: [
      { input: "s = \"()\"", output: "true" },
      { input: "s = \"()[]{}\"", output: "true" },
      { input: "s = \"(]\"", output: "false" },
      { input: "s = \"([])\"", output: "true" }
    ],
    tags: ["string", "stack"],
    constraints: "<ul><li><code>1 <= s.length <= 10<sup>4</sup></code></li><li><code>s</code> consists of parentheses only <code>'()[]{}'</code>.</li></ul>",
    hints: `Hint 1: Use a stack. When you encounter an opening bracket, push it onto the stack.
Hint 2: When you encounter a closing bracket, check if the stack is empty or if the top of the stack does not match the matching opening bracket. If so, return false.
Hint 3: At the end of the string, the stack must be empty for the string to be valid.`,
    editorial: `### Approach: Stack

1. Initialize an empty stack.
2. Iterate through each character in the string.
3. If opening bracket, push.
4. If closing bracket, check top of stack matches.
5. Return true if stack is empty at the end.

\`\`\`python
class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {")": "(", "}": "{", "]": "["}
        for char in s:
            if char in mapping:
                top = stack.pop() if stack else '#'
                if mapping[char] != top:
                    return False
            else:
                stack.append(char)
        return not stack
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(N) |`,
    examples: {
      "Example 1": { input: "s = \"()\"", output: "true", explanation: "" },
      "Example 2": { input: "s = \"()[]{}\"", output: "true", explanation: "" },
      "Example 3": { input: "s = \"(]\"", output: "false", explanation: "" }
    },
    codeSnippets: {
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        `,
      javascript: `/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function(s) {
    
};`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        mapping = {")": "(", "}": "{", "]": "["}
        for char in s:
            if char in mapping:
                top = stack.pop() if stack else '#'
                if mapping[char] != top:
                    return False
            else:
                stack.append(char)
        return not stack`,
      javascript: `var isValid = function(s) {
    const stack = [];
    const mapping = {')': '(', '}': '{', ']': '['};
    for (const char of s) {
        if (char in mapping) {
            const top = stack.pop() || '#';
            if (mapping[char] !== top) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
};`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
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
};`
    }
  },
  {
    title: "Merge Two Sorted Lists",
    description: `<p>You are given the heads of two sorted linked lists <code>list1</code> and <code>list2</code>.</p>
<p>Merge the two lists into one <strong>sorted</strong> list. The list should be made by splicing together the nodes of the first two lists.</p>
<p>Return <em>the head of the merged linked list</em>.</p>`,
    difficulty: "easy",
    testcases: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" },
      { input: "list1 = [], list2 = []", output: "[]" },
      { input: "list1 = [], list2 = [0]", output: "[0]" }
    ],
    tags: ["linked-list", "recursion"],
    constraints: "<ul><li>The number of nodes in both lists is in the range <code>[0, 50]</code>.</li><li><code>-100 <= Node.val <= 100</code></li><li>Both <code>list1</code> and <code>list2</code> are sorted in <strong>non-decreasing</strong> order.</li></ul>",
    hints: `Hint 1: Use a dummy node to simplify the creation and linking of the merged list.
Hint 2: Use two pointers to traverse the two lists, comparing the values at each step.
Hint 3: Attach the node with the smaller value to the merged list and move its pointer forward.
Hint 4: Once one of the lists is exhausted, attach the remainder of the other list.`,
    editorial: `### Approach: Iterative Two Pointers

1. Create a dummy head node and a tail pointer.
2. While both lists are not null:
   - Compare values, append smaller, move the pointer.
3. Append remaining nodes from the non-empty list.
4. Return dummy.next.

\`\`\`python
class Solution:
    def mergeTwoLists(self, list1, list2):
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
        tail.next = list1 or list2
        return dummy.next
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N + M) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]", explanation: "" },
      "Example 2": { input: "list1 = [], list2 = []", output: "[]", explanation: "" },
      "Example 3": { input: "list1 = [], list2 = [0]", output: "[0]", explanation: "" }
    },
    codeSnippets: {
      python: `# Definition for singly-linked list.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next
class Solution:
    def mergeTwoLists(self, list1: Optional[ListNode], list2: Optional[ListNode]) -> Optional[ListNode]:
        `,
      javascript: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeTwoLists = function(list1, list2) {
    
};`,
      cpp: `/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def mergeTwoLists(self, list1, list2):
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
        tail.next = list1 or list2
        return dummy.next`,
      javascript: `var mergeTwoLists = function(list1, list2) {
    const dummy = new ListNode(-1);
    let tail = dummy;
    while (list1 && list2) {
        if (list1.val <= list2.val) {
            tail.next = list1;
            list1 = list1.next;
        } else {
            tail.next = list2;
            list2 = list2.next;
        }
        tail = tail.next;
    }
    tail.next = list1 || list2;
    return dummy.next;
};`,
      cpp: `class Solution {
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
};`
    }
  },
  {
    title: "Best Time to Buy and Sell Stock",
    description: `<p>You are given an array <code>prices</code> where <code>prices[i]</code> is the price of a given stock on the <code>i<sup>th</sup></code> day.</p>
<p>You want to maximize your profit by choosing a <strong>single day</strong> to buy one stock and choosing a <strong>different day in the future</strong> to sell that stock.</p>
<p>Return <em>the maximum profit you can achieve from this transaction</em>. If you cannot achieve any profit, return <code>0</code>.</p>`,
    difficulty: "easy",
    testcases: [
      { input: "prices = [7,1,5,3,6,4]", output: "5" },
      { input: "prices = [7,6,4,3,1]", output: "0" }
    ],
    tags: ["array", "dynamic-programming"],
    constraints: "<ul><li><code>1 <= prices.length <= 10<sup>5</sup></code></li><li><code>0 <= prices[i] <= 10<sup>4</sup></code></li></ul>",
    hints: `Hint 1: Keep track of the lowest price you have seen so far as you iterate through the list.
Hint 2: For each price, compute the profit if you sold at this price after buying at the lowest price seen so far.
Hint 3: Update the maximum profit if this profit is greater than the previous maximum.`,
    editorial: `### Approach: Single Pass

Track minimum price seen and max profit simultaneously.

\`\`\`python
class Solution:
    def maxProfit(self, prices):
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            if price < min_price:
                min_price = price
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5." },
      "Example 2": { input: "prices = [7,6,4,3,1]", output: "0", explanation: "In this case, no transactions are done and the max profit = 0." }
    },
    codeSnippets: {
      python: `class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        `,
      javascript: `/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    
};`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def maxProfit(self, prices):
        min_price = float('inf')
        max_profit = 0
        for price in prices:
            if price < min_price:
                min_price = price
            elif price - min_price > max_profit:
                max_profit = price - min_price
        return max_profit`,
      javascript: `var maxProfit = function(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (const price of prices) {
        if (price < minPrice) {
            minPrice = price;
        } else if (price - minPrice > maxProfit) {
            maxProfit = price - minPrice;
        }
    }
    return maxProfit;
};`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX;
        int maxProfit = 0;
        for (int price : prices) {
            if (price < minPrice) {
                minPrice = price;
            } else {
                maxProfit = max(maxProfit, price - minPrice);
            }
        }
        return maxProfit;
    }
};`
    }
  },
  {
    title: "Valid Anagram",
    description: `<p>Given two strings <code>s</code> and <code>t</code>, return <code>true</code> if <code>t</code> is an anagram of <code>s</code>, and <code>false</code> otherwise.</p>`,
    difficulty: "easy",
    testcases: [
      { input: "s = \"anagram\", t = \"nagaram\"", output: "true" },
      { input: "s = \"rat\", t = \"car\"", output: "false" }
    ],
    tags: ["hash-table", "string", "sorting"],
    constraints: "<ul><li><code>1 <= s.length, t.length <= 5 * 10<sup>4</sup></code></li><li><code>s</code> and <code>t</code> consist of lowercase English letters.</li></ul>",
    hints: `Hint 1: An anagram has the exact same characters with the exact same frequencies.
Hint 2: You can count the frequencies of characters in both strings and compare them.
Hint 3: Use a single array of size 26 (for lowercase English letters) — increment for s and decrement for t.`,
    editorial: `### Approach: Frequency Counter

Count char frequencies of s, decrement for t. All counts must be 0.

\`\`\`python
class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        for c in t:
            if c not in count or count[c] == 0:
                return False
            count[c] -= 1
        return True
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "s = \"anagram\", t = \"nagaram\"", output: "true", explanation: "" },
      "Example 2": { input: "s = \"rat\", t = \"car\"", output: "false", explanation: "" }
    },
    codeSnippets: {
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        `,
      javascript: `/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    
};`,
      cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False
        count = {}
        for c in s:
            count[c] = count.get(c, 0) + 1
        for c in t:
            if c not in count or count[c] == 0:
                return False
            count[c] -= 1
        return True`,
      javascript: `var isAnagram = function(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    for (const c of s) {
        count[c] = (count[c] || 0) + 1;
    }
    for (const c of t) {
        if (!count[c]) return false;
        count[c]--;
    }
    return true;
};`,
      cpp: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.length() != t.length()) return false;
        vector<int> count(26, 0);
        for (int i = 0; i < s.length(); i++) {
            count[s[i] - 'a']++;
            count[t[i] - 'a']--;
        }
        for (int c : count) {
            if (c != 0) return false;
        }
        return true;
    }
};`
    }
  },
  {
    title: "Maximum Subarray",
    description: `<p>Given an integer array <code>nums</code>, find the subarray with the largest sum, and return <em>its sum</em>.</p>`,
    difficulty: "medium",
    testcases: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6" },
      { input: "nums = [1]", output: "1" },
      { input: "nums = [5,4,-1,7,8]", output: "23" }
    ],
    tags: ["array", "divide-and-conquer", "dynamic-programming"],
    constraints: "<ul><li><code>1 <= nums.length <= 10<sup>5</sup></code></li><li><code>-10<sup>4</sup> <= nums[i] <= 10<sup>4</sup></code></li></ul>",
    hints: `Hint 1: A brute force approach calculates the sum of all possible subarrays, which takes O(n^2) time.
Hint 2: Try to solve it dynamically. For each element, what is the maximum subarray ending at that element?
Hint 3: Kadane's Algorithm: At each index, you can either extend current subarray or start a new one.`,
    editorial: `### Approach: Kadane's Algorithm

\`current_sum = max(num, current_sum + num)\`
\`max_sum = max(max_sum, current_sum)\`

\`\`\`python
class Solution:
    def maxSubArray(self, nums):
        max_sum = nums[0]
        curr_sum = nums[0]
        for num in nums[1:]:
            curr_sum = max(num, curr_sum + num)
            max_sum = max(max_sum, curr_sum)
        return max_sum
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "The subarray [4,-1,2,1] has the largest sum 6." },
      "Example 2": { input: "nums = [1]", output: "1", explanation: "The subarray [1] has the largest sum 1." },
      "Example 3": { input: "nums = [5,4,-1,7,8]", output: "23", explanation: "The subarray [5,4,-1,7,8] has the largest sum 23." }
    },
    codeSnippets: {
      python: `class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        `,
      javascript: `/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    
};`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def maxSubArray(self, nums):
        max_sum = nums[0]
        curr_sum = nums[0]
        for num in nums[1:]:
            curr_sum = max(num, curr_sum + num)
            max_sum = max(max_sum, curr_sum)
        return max_sum`,
      javascript: `var maxSubArray = function(nums) {
    let maxSum = nums[0];
    let currSum = nums[0];
    for (let i = 1; i < nums.length; i++) {
        currSum = Math.max(nums[i], currSum + nums[i]);
        maxSum = Math.max(maxSum, currSum);
    }
    return maxSum;
};`,
      cpp: `class Solution {
public:
    int maxSubArray(vector<int>& nums) {
        int maxSum = nums[0];
        int currSum = nums[0];
        for (int i = 1; i < nums.size(); i++) {
            currSum = max(nums[i], currSum + nums[i]);
            maxSum = max(maxSum, currSum);
        }
        return maxSum;
    }
};`
    }
  },
  {
    title: "Longest Substring Without Repeating Characters",
    description: `<p>Given a string <code>s</code>, find the length of the <strong>longest substring</strong> without repeating characters.</p>`,
    difficulty: "medium",
    testcases: [
      { input: "s = \"abcabcbb\"", output: "3" },
      { input: "s = \"bbbbb\"", output: "1" },
      { input: "s = \"pwwkew\"", output: "3" }
    ],
    tags: ["hash-table", "string", "sliding-window"],
    constraints: "<ul><li><code>0 <= s.length <= 5 * 10<sup>4</sup></code></li><li><code>s</code> consists of English letters, digits, symbols and spaces.</li></ul>",
    hints: `Hint 1: Use a sliding window approach with two pointers (left and right) representing the current substring.
Hint 2: Keep track of the characters in the current window using a hash set.
Hint 3: Move the right pointer to expand the window. If a duplicate is found, move left until it's removed.`,
    editorial: `### Approach: Sliding Window with HashSet

Maintain a window [left, right] of unique characters.

\`\`\`python
class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        char_set = set()
        left = max_len = 0
        for right in range(len(s)):
            while s[right] in char_set:
                char_set.remove(s[left])
                left += 1
            char_set.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(min(N, 128)) |`,
    examples: {
      "Example 1": { input: "s = \"abcabcbb\"", output: "3", explanation: "The answer is \"abc\", with the length of 3." },
      "Example 2": { input: "s = \"bbbbb\"", output: "1", explanation: "The answer is \"b\", with the length of 1." },
      "Example 3": { input: "s = \"pwwkew\"", output: "3", explanation: "The answer is \"wke\", with the length of 3." }
    },
    codeSnippets: {
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        `,
      javascript: `/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    
};`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        char_set = set()
        left = max_len = 0
        for right in range(len(s)):
            while s[right] in char_set:
                char_set.remove(s[left])
                left += 1
            char_set.add(s[right])
            max_len = max(max_len, right - left + 1)
        return max_len`,
      javascript: `var lengthOfLongestSubstring = function(s) {
    const charSet = new Set();
    let left = 0, maxLen = 0;
    for (let right = 0; right < s.length; right++) {
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        charSet.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
};`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        unordered_set<char> charSet;
        int left = 0, maxLen = 0;
        for (int right = 0; right < s.length(); right++) {
            while (charSet.count(s[right])) {
                charSet.erase(s[left]);
                left++;
            }
            charSet.insert(s[right]);
            maxLen = max(maxLen, right - left + 1);
        }
        return maxLen;
    }
};`
    }
  },
  {
    title: "Container With Most Water",
    description: `<p>You are given an integer array <code>height</code> of length <code>n</code>. There are <code>n</code> vertical lines drawn such that the two endpoints of the <code>i<sup>th</sup></code> line are <code>(i, 0)</code> and <code>(i, height[i])</code>.</p>
<p>Find two lines that together with the x-axis form a container, such that the container contains the most water.</p>
<p>Return <em>the maximum amount of water a container can store</em>.</p>`,
    difficulty: "medium",
    testcases: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" },
      { input: "height = [1,1]", output: "1" }
    ],
    tags: ["array", "two-pointers", "greedy"],
    constraints: "<ul><li><code>n == height.length</code></li><li><code>2 <= n <= 10<sup>5</sup></code></li><li><code>0 <= height[i] <= 10<sup>4</sup></code></li></ul>",
    hints: `Hint 1: Start with two pointers at the extreme ends of the array.
Hint 2: Area = min(height[left], height[right]) * (right - left)
Hint 3: To find a larger area, move the pointer that points to the shorter line inward.`,
    editorial: `### Approach: Two Pointers

Area bounded by shorter line. Move the shorter pointer inward to seek a larger height.

\`\`\`python
class Solution:
    def maxArea(self, height):
        left, right = 0, len(height) - 1
        max_area = 0
        while left < right:
            h = min(height[left], height[right])
            max_area = max(max_area, h * (right - left))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_area
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", explanation: "The vertical lines are at positions with heights 8 and 7, width = 7. Area = 7 * 7 = 49." },
      "Example 2": { input: "height = [1,1]", output: "1", explanation: "" }
    },
    codeSnippets: {
      python: `class Solution:
    def maxArea(self, height: List[int]) -> int:
        `,
      javascript: `/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    
};`,
      cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def maxArea(self, height):
        left, right = 0, len(height) - 1
        max_area = 0
        while left < right:
            h = min(height[left], height[right])
            max_area = max(max_area, h * (right - left))
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return max_area`,
      javascript: `var maxArea = function(height) {
    let left = 0, right = height.length - 1;
    let maxArea = 0;
    while (left < right) {
        const h = Math.min(height[left], height[right]);
        maxArea = Math.max(maxArea, h * (right - left));
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxArea;
};`,
      cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int maxArea = 0;
        while (left < right) {
            int h = min(height[left], height[right]);
            maxArea = max(maxArea, h * (right - left));
            if (height[left] < height[right]) left++;
            else right--;
        }
        return maxArea;
    }
};`
    }
  },
  {
    title: "Three Sum",
    description: `<p>Given an integer array <code>nums</code>, return all the triplets <code>[nums[i], nums[j], nums[k]]</code> such that <code>i != j</code>, <code>i != k</code>, and <code>j != k</code>, and <code>nums[i] + nums[j] + nums[k] == 0</code>.</p>
<p>Notice that the solution set must not contain duplicate triplets.</p>`,
    difficulty: "medium",
    testcases: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
      { input: "nums = [0,1,1]", output: "[]" },
      { input: "nums = [0,0,0]", output: "[[0,0,0]]" }
    ],
    tags: ["array", "two-pointers", "sorting"],
    constraints: "<ul><li><code>3 <= nums.length <= 3000</code></li><li><code>-10<sup>5</sup> <= nums[i] <= 10<sup>5</sup></code></li></ul>",
    hints: `Hint 1: Sorting the array makes it easier to skip duplicates and use two pointers.
Hint 2: Fix the first element. Use two pointers for the remaining two elements.
Hint 3: Skip duplicate values at all three positions to avoid duplicate triplets.`,
    editorial: `### Approach: Sort + Two Pointers

1. Sort the array.
2. For each index i, use two pointers (left=i+1, right=n-1).
3. If sum < 0, left++. If sum > 0, right--.
4. Skip duplicates.

\`\`\`python
class Solution:
    def threeSum(self, nums):
        nums.sort()
        res = []
        for i in range(len(nums)-2):
            if nums[i] > 0: break
            if i > 0 and nums[i] == nums[i-1]: continue
            l, r = i+1, len(nums)-1
            while l < r:
                s = nums[i] + nums[l] + nums[r]
                if s < 0: l += 1
                elif s > 0: r -= 1
                else:
                    res.append([nums[i], nums[l], nums[r]])
                    while l < r and nums[l] == nums[l+1]: l += 1
                    while l < r and nums[r] == nums[r-1]: r -= 1
                    l += 1; r -= 1
        return res
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(N^2) |
| **Space** | O(log N) |`,
    examples: {
      "Example 1": { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]", explanation: "nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0. nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0. nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0." },
      "Example 2": { input: "nums = [0,1,1]", output: "[]", explanation: "The only possible triplet does not sum up to 0." },
      "Example 3": { input: "nums = [0,0,0]", output: "[[0,0,0]]", explanation: "The only possible triplet sums up to 0." }
    },
    codeSnippets: {
      python: `class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        `,
      javascript: `/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    
};`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def threeSum(self, nums):
        nums.sort()
        res = []
        for i in range(len(nums)-2):
            if nums[i] > 0: break
            if i > 0 and nums[i] == nums[i-1]: continue
            l, r = i+1, len(nums)-1
            while l < r:
                s = nums[i] + nums[l] + nums[r]
                if s < 0: l += 1
                elif s > 0: r -= 1
                else:
                    res.append([nums[i], nums[l], nums[r]])
                    while l < r and nums[l] == nums[l+1]: l += 1
                    while l < r and nums[r] == nums[r-1]: r -= 1
                    l += 1; r -= 1
        return res`,
      javascript: `var threeSum = function(nums) {
    nums.sort((a, b) => a - b);
    const res = [];
    for (let i = 0; i < nums.length - 2; i++) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] === nums[i-1]) continue;
        let l = i + 1, r = nums.length - 1;
        while (l < r) {
            const sum = nums[i] + nums[l] + nums[r];
            if (sum < 0) l++;
            else if (sum > 0) r--;
            else {
                res.push([nums[i], nums[l], nums[r]]);
                while (l < r && nums[l] === nums[l+1]) l++;
                while (l < r && nums[r] === nums[r-1]) r--;
                l++; r--;
            }
        }
    }
    return res;
};`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        for (int i = 0; i < (int)nums.size() - 2; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i-1]) continue;
            int l = i + 1, r = nums.size() - 1;
            while (l < r) {
                int sum = nums[i] + nums[l] + nums[r];
                if (sum < 0) l++;
                else if (sum > 0) r--;
                else {
                    res.push_back({nums[i], nums[l], nums[r]});
                    while (l < r && nums[l] == nums[l+1]) l++;
                    while (l < r && nums[r] == nums[r-1]) r--;
                    l++; r--;
                }
            }
        }
        return res;
    }
};`
    }
  },
  {
    title: "Median of Two Sorted Arrays",
    description: `<p>Given two sorted arrays <code>nums1</code> and <code>nums2</code> of size <code>m</code> and <code>n</code> respectively, return <strong>the median</strong> of the two sorted arrays.</p>
<p>The overall run time complexity should be <code>O(log (m+n))</code>.</p>`,
    difficulty: "hard",
    testcases: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000" },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000" }
    ],
    tags: ["array", "binary-search", "divide-and-conquer"],
    constraints: "<ul><li><code>nums1.length == m</code></li><li><code>nums2.length == n</code></li><li><code>0 <= m <= 1000</code></li><li><code>0 <= n <= 1000</code></li><li><code>1 <= m + n <= 2000</code></li><li><code>-10<sup>6</sup> <= nums1[i], nums2[i] <= 10<sup>6</sup></code></li></ul>",
    hints: `Hint 1: A simple approach is to merge the arrays (O(n+m) time), but the problem asks for O(log(m+n)).
Hint 2: Use binary search to partition the two arrays into left and right halves.
Hint 3: Binary search on the smaller array. Find a partition where max(left) <= min(right).`,
    editorial: `### Approach: Binary Search on Partitions

Binary search the partition point i in the smaller array.
Compute j = (m + n + 1) // 2 - i.

\`\`\`python
class Solution:
    def findMedianSortedArrays(self, nums1, nums2):
        A, B = nums1, nums2
        if len(A) > len(B): A, B = B, A
        total = len(A) + len(B)
        half = (total + 1) // 2
        l, r = 0, len(A)
        while l <= r:
            i = (l + r) // 2
            j = half - i
            A_left = A[i-1] if i > 0 else float('-inf')
            A_right = A[i] if i < len(A) else float('inf')
            B_left = B[j-1] if j > 0 else float('-inf')
            B_right = B[j] if j < len(B) else float('inf')
            if A_left <= B_right and B_left <= A_right:
                if total % 2: return max(A_left, B_left)
                return (max(A_left, B_left) + min(A_right, B_right)) / 2
            elif A_left > B_right: r = i - 1
            else: l = i + 1
\`\`\`

| Complexity | Value |
| --- | --- |
| **Time** | O(log(min(M, N))) |
| **Space** | O(1) |`,
    examples: {
      "Example 1": { input: "nums1 = [1,3], nums2 = [2]", output: "2.00000", explanation: "Merged array = [1,2,3] and median is 2." },
      "Example 2": { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.50000", explanation: "Merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5." }
    },
    codeSnippets: {
      python: `class Solution:
    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:
        `,
      javascript: `/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function(nums1, nums2) {
    
};`,
      cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        
    }
};`
    },
    referenceSolutions: {
      python: `class Solution:
    def findMedianSortedArrays(self, nums1, nums2):
        A, B = nums1, nums2
        if len(A) > len(B): A, B = B, A
        total = len(A) + len(B)
        half = (total + 1) // 2
        l, r = 0, len(A)
        while l <= r:
            i = (l + r) // 2
            j = half - i
            A_left = A[i-1] if i > 0 else float('-inf')
            A_right = A[i] if i < len(A) else float('inf')
            B_left = B[j-1] if j > 0 else float('-inf')
            B_right = B[j] if j < len(B) else float('inf')
            if A_left <= B_right and B_left <= A_right:
                if total % 2: return max(A_left, B_left)
                return (max(A_left, B_left) + min(A_right, B_right)) / 2
            elif A_left > B_right: r = i - 1
            else: l = i + 1`,
      javascript: `var findMedianSortedArrays = function(nums1, nums2) {
    if (nums1.length > nums2.length) [nums1, nums2] = [nums2, nums1];
    const m = nums1.length, n = nums2.length;
    const half = Math.floor((m + n + 1) / 2);
    let l = 0, r = m;
    while (l <= r) {
        const i = Math.floor((l + r) / 2);
        const j = half - i;
        const A_left = i > 0 ? nums1[i-1] : -Infinity;
        const A_right = i < m ? nums1[i] : Infinity;
        const B_left = j > 0 ? nums2[j-1] : -Infinity;
        const B_right = j < n ? nums2[j] : Infinity;
        if (A_left <= B_right && B_left <= A_right) {
            if ((m + n) % 2) return Math.max(A_left, B_left);
            return (Math.max(A_left, B_left) + Math.min(A_right, B_right)) / 2;
        } else if (A_left > B_right) r = i - 1;
        else l = i + 1;
    }
};`,
      cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        if (nums1.size() > nums2.size()) return findMedianSortedArrays(nums2, nums1);
        int m = nums1.size(), n = nums2.size();
        int half = (m + n + 1) / 2;
        int l = 0, r = m;
        while (l <= r) {
            int i = (l + r) / 2;
            int j = half - i;
            int A_left = (i > 0) ? nums1[i-1] : INT_MIN;
            int A_right = (i < m) ? nums1[i] : INT_MAX;
            int B_left = (j > 0) ? nums2[j-1] : INT_MIN;
            int B_right = (j < n) ? nums2[j] : INT_MAX;
            if (A_left <= B_right && B_left <= A_right) {
                if ((m + n) % 2) return max(A_left, B_left);
                return (max(A_left, B_left) + min(A_right, B_right)) / 2.0;
            } else if (A_left > B_right) r = i - 1;
            else l = i + 1;
        }
        return 0.0;
    }
};`
    }
  }
];

async function seed() {
  try {
    console.log("Connecting to MongoDB at:", MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log("Connected successfully!");

    for (const data of problemsData) {
      console.log(`Inserting problem: "${data.title}"...`);
      const existing = await Problem.findOne({ title: data.title });
      if (existing) {
        console.log(`Problem "${data.title}" already exists. Skipping...`);
        continue;
      }
      const problem = new Problem(data);
      await problem.save();
      console.log(`Successfully inserted "${data.title}"`);
    }

    console.log("All problems seeded!");
  } catch (error) {
    console.error("Error seeding problems:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

seed();
