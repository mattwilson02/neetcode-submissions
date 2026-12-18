class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groupByChars = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const sortedByLetters = strs[i].split("").sort().join();
            const hasMatchingChars = groupByChars.has(sortedByLetters);
            if (hasMatchingChars) {
                groupByChars.set(sortedByLetters, [...groupByChars.get(sortedByLetters), strs[i]]);
            } else {
                groupByChars.set(sortedByLetters, [strs[i]]);
            }
        }

        console.log(groupByChars.values())

        return Array.from(groupByChars.values());
    }
}
