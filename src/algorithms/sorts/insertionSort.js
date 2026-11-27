/**
 * Insertion Sort
 *
 * Inserts each new element into its proper position
 * within the sorted portion.
 *
 * Best:    O(n)
 * Average: O(n²)
 * Worst:   O(n²)
 * Space:   O(1) auxiliary space
 */

export default function insertionSort(input) {
 const array = input;

  for (let i = 1; i < array.length; i++) {
    const key = array[i];
    let j = i - 1;

    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      j--;
    }

    array[j + 1] = key;
  }

  return array;
}