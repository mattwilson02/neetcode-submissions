class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const groupedByLetters = new Map<string, string[]>();

        for (let i = 0; i < strs.length; i++) {
            const sortedByLetters = strs[i].split("").sort().join();

            groupedByLetters.set(
                sortedByLetters,
                groupedByLetters.get(sortedByLetters)
                    ? [...groupedByLetters.get(sortedByLetters), strs[i]]
                    : [strs[i]],
            );
        }

        return Array.from(groupedByLetters.values());
    }
}
