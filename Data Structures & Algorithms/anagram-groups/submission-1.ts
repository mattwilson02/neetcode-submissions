class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groupByChars = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const sortedByLetters = strs[i].split("").sort().join();

            groupByChars.set(
                sortedByLetters,
                groupByChars.get(sortedByLetters)
                    ? [...groupByChars.get(sortedByLetters), strs[i]]
                    : [strs[i]],
            );
        }

        return Array.from(groupByChars.values());
    }
}
