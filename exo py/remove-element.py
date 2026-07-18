from typing import List

class Solution:
    def removeElement(self, nums: List[int], val: int) -> int:
        k = 0
        for i in range(len(nums)):
            if nums[i] != val:
                nums[k] = nums[i]
                k += 1
        return k

# --- This part allows you to RUN the code locally ---
if __name__ == "__main__":
    solver = Solution()
    
    # Test Case 1
    test_nums = [3, 2, 2, 3]
    test_val = 3
    
    print(f"Original array: {test_nums}")
    k = solver.removeElement(test_nums, test_val)
    
    print(f"Resulting k: {k}")
    print(f"Modified array (first k elements): {test_nums[:k]}")