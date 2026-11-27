import bubbleSort from "./sorts/bubbleSort.js";
import bubbleSortSource from "./sorts/bubbleSort.js?raw";

import quickSort from "./sorts/quickSort.js";
import quickSortSource from "./sorts/quickSort.js?raw";

import selectionSort from "./sorts/selectionSort.js";
import selectionSortSource from "./sorts/selectionSort.js?raw";

import heapSort from "./sorts/heapSort.js";
import heapSortSource from "./sorts/heapSort.js?raw";

import insertionSort from "./sorts/insertionSort.js";
import insertionSortSource from "./sorts/insertionSort.js?raw";

import mergeSort from "./sorts/mergeSort.js";
import mergeSortSource from "./sorts/mergeSort.js?raw";

const sortingRegistry = {
  "bubble-sort": {
    sort: bubbleSort,
    source: bubbleSortSource,
  },

  "quick-sort": {
    sort: quickSort,
    source: quickSortSource,
  },

  "selection-sort": {
    sort: selectionSort,
    source: selectionSortSource,
  },

  "heap-sort": {
    sort: heapSort,
    source: heapSortSource,
  },

  "insertion-sort": {
    sort: insertionSort,
    source: insertionSortSource,
  },

  "merge-sort": {
    sort: mergeSort,
    source: mergeSortSource,
  },
};

export default sortingRegistry;