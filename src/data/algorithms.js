
const algorithms = [
  {
    number: "01",
    name: "Bubble Sort",
    slug: "bubble-sort",

    // Overview card information
    complexity: "O(n²)",
    description:
      "A comparison-based algorithm that repeatedly swaps adjacent elements.",

    // Individual detail page
    tagline: "The adjacent comparison approach",

    intro:
      "Bubble Sort repeatedly compares neighboring elements and swaps them when they are in the wrong order. After each pass, a larger element settles into its final position near the end of the array.",

    howItWorks: [
      "Start at the beginning of the array.",
      "Compare each pair of adjacent elements.",
      "Swap the pair if the left element is larger.",
      "Repeat the process over the unsorted portion.",
      "Stop when a complete pass requires no swaps or the array is sorted.",
    ],

    bestCase: "O(n)",
    averageCase: "O(n²)",
    worstCase: "O(n²)",
    spaceComplexity: "O(1)",

    stable: "Yes",
    inPlace: "Yes",

    advantages: [
      "Easy to understand and implement.",
      "Uses constant auxiliary space.",
      "Can finish quickly when the array is already sorted, with an early-exit check.",
    ],

    limitations: [
      "Performs many comparisons and swaps on large unsorted arrays.",
      "Usually performs poorly compared with more efficient general-purpose sorting algorithms.",
    ],

    useCases:
      "Useful for learning sorting fundamentals and demonstrating comparisons and swaps. It is rarely a good choice for large datasets.",

    videoId: "xli_FI7CuzA",
  },

  {
    number: "02",
    name: "Quick Sort",
    slug: "quick-sort",

    // Overview card information
    complexity: "O(n log n)",
    description:
      "A divide-and-conquer algorithm that partitions a dataset around a pivot.",

    // Individual detail page
    tagline: "Divide, partition, and conquer",

    intro:
      "Quick Sort selects a pivot and partitions the array so that smaller elements go to one side and larger elements go to the other. It recursively sorts the resulting partitions.",

    howItWorks: [
      "Choose a pivot element.",
      "Partition the array around the pivot.",
      "Place the pivot in its partitioned position.",
      "Recursively sort the left and right partitions.",
      "Finish when each partition contains at most one element.",
    ],

    bestCase: "O(n log n)",
    averageCase: "O(n log n)",
    worstCase: "O(n²)",
    spaceComplexity: "O(log n) average; O(n) worst case",

    stable: "No",
    inPlace: "Yes, with additional recursion-stack space",

    advantages: [
      "Often performs well in practice.",
      "Partitions the array in place in this implementation.",
      "Has average-case time complexity of O(n log n).",
    ],

    limitations: [
      "Poor pivot choices can produce quadratic worst-case performance.",
      "The implementation uses recursion and is not stable.",
    ],

    useCases:
      "Useful for general-purpose in-memory sorting when good average performance is desired and a suitable pivot strategy is used.",

    videoId: "Hoixgm4-P4M",
  },

  {
    number: "03",
    name: "Selection Sort",
    slug: "selection-sort",

    // Overview card information
    complexity: "O(n²)",
    description:
      "Repeatedly selects the smallest remaining element and places it in position.",

    // Individual detail page
    tagline: "Select the next minimum",

    intro:
      "Selection Sort repeatedly finds the smallest element in the unsorted portion of the array and swaps it into the next available position in the sorted portion.",

    howItWorks: [
      "Start at the first position.",
      "Search the remaining unsorted portion for the smallest element.",
      "Swap that element into the current position.",
      "Move the boundary of the sorted portion forward.",
      "Repeat until all positions are sorted.",
    ],

    bestCase: "O(n²)",
    averageCase: "O(n²)",
    worstCase: "O(n²)",
    spaceComplexity: "O(1)",

    stable: "No, in this implementation",
    inPlace: "Yes",

    advantages: [
      "Simple to implement and understand.",
      "Uses constant auxiliary space.",
      "Performs at most n - 1 element swaps for an array of length n.",
    ],

    limitations: [
      "Still scans the unsorted portion when the input is already sorted.",
      "Quadratic comparison growth makes it unsuitable for large datasets.",
    ],

    useCases:
      "Useful for demonstrating minimum selection and for small datasets where implementation simplicity matters more than speed.",

    videoId: "g-PGLbMth_g",
  },

  {
    number: "04",
    name: "Heap Sort",
    slug: "heap-sort",

    // Overview card information
    complexity: "O(n log n)",
    description:
      "Uses a heap data structure to repeatedly extract elements in sorted order.",

    // Individual detail page
    tagline: "Turn the array into a heap",

    intro:
      "Heap Sort builds a max heap, a binary-tree structure in which each parent is at least as large as its children. It repeatedly moves the maximum element to the end of the array and restores the heap.",

    howItWorks: [
      "Transform the array into a max heap.",
      "Swap the root, which contains the maximum, with the last element in the heap.",
      "Reduce the heap's active size.",
      "Restore the max-heap property.",
      "Repeat until the remaining heap contains one element.",
    ],

    bestCase: "O(n log n)",
    averageCase: "O(n log n)",
    worstCase: "O(n log n)",
    spaceComplexity: "O(1) auxiliary space",

    stable: "No",
    inPlace: "Yes",

    advantages: [
      "Provides O(n log n) worst-case time complexity.",
      "Uses constant auxiliary space in this iterative implementation.",
      "Avoids Quick Sort's quadratic worst-case time complexity.",
    ],

    limitations: [
      "Often has less favorable cache behavior than some competing algorithms.",
      "Is not stable.",
      "Heap operations can be less intuitive to follow initially.",
    ],

    useCases:
      "Useful when a predictable O(n log n) worst-case bound and low auxiliary space are important.",

    videoId: "2DmK_H7IdTo",
  },

  {
    number: "05",
    name: "Insertion Sort",
    slug: "insertion-sort",

    // Overview card information
    complexity: "O(n²)",
    description:
      "Builds the sorted sequence one element at a time by inserting each item.",

    // Individual detail page
    tagline: "Build the sorted portion",

    intro:
      "Insertion Sort grows a sorted portion of the array one element at a time. It takes the next element and shifts larger elements to the right until it can insert that element into its correct position.",

    howItWorks: [
      "Treat the first element as the initial sorted portion.",
      "Select the next element as the key.",
      "Compare the key with the elements before it.",
      "Shift larger elements one position to the right.",
      "Insert the key into the open position and continue.",
    ],

    bestCase: "O(n)",
    averageCase: "O(n²)",
    worstCase: "O(n²)",
    spaceComplexity: "O(1)",

    stable: "Yes",
    inPlace: "Yes",

    advantages: [
      "Works well on small or nearly sorted arrays.",
      "Uses constant auxiliary space.",
      "Is stable when equal elements are not moved past each other.",
    ],

    limitations: [
      "Requires quadratic time on average for large, unsorted datasets.",
      "Repeated shifts can become expensive as the input grows.",
    ],

    useCases:
      "Useful for small arrays, nearly sorted data, and as a building block in some hybrid sorting algorithms.",

    videoId: "JU767SDMDvA",
  },

  {
    number: "06",
    name: "Merge Sort",
    slug: "merge-sort",

    // Overview card information
    complexity: "O(n log n)",
    description:
      "A divide-and-conquer algorithm that recursively splits and merges datasets.",

    // Individual detail page
    tagline: "Split the problem, then merge",

    intro:
      "Merge Sort divides an array into smaller subarrays, recursively sorts them, and merges the sorted pieces. Its running time remains O(n log n) across best, average, and worst cases.",

    howItWorks: [
      "Divide the array into two halves.",
      "Recursively sort each half.",
      "Compare the leading elements of the sorted halves.",
      "Copy the smaller element into the merged output.",
      "Continue until the entire array has been merged in order.",
    ],

    bestCase: "O(n log n)",
    averageCase: "O(n log n)",
    worstCase: "O(n log n)",
    spaceComplexity: "O(n)",

    stable: "Yes, in this implementation",
    inPlace: "No, in this array-based implementation",

    advantages: [
      "Maintains O(n log n) time complexity in the worst case.",
      "Preserves the relative order of equal elements in this implementation.",
      "Offers predictable growth as input size increases.",
    ],

    limitations: [
      "Requires additional memory proportional to the input size.",
      "Can involve more copying and allocation than some in-place algorithms.",
    ],

    useCases:
      "Useful when predictable performance and stability are important, including sorting linked lists and processing large datasets with suitable external-memory approaches.",

    videoId: "4VqmGXwpLqc",
  },
];

export default algorithms;
