/**
 * Bubble Sort
 *
 * Repeatedly swaps adjacent elements that are out of order.
 *
 * Best:    O(n), with early termination
 * Average: O(n²)
 * Worst:   O(n²)
 * Space:   O(1) auxiliary space
 */

export default function bubbleSort(input) {
  
const array = input;

  for (let end = array.length - 1; end > 0; end--) {
    let swapped = false;

    for (let i = 0; i < end; i++) {
      if (array[i] > array[i + 1]) {
        [array[i], array[i + 1]] = [
          array[i + 1],
          array[i],
        ];

        swapped = true;
      }
    }

    // If no swaps occurred, the array is already sorted.
    if (!swapped) {
      break;
    }
  }

  return array;
}