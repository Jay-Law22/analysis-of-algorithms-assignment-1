/**
 * Selection Sort
 *
 * Finds the minimum element in the unsorted portion
 * and places it at the current position.
 *
 * Best/Average/Worst: O(n²)
 * Auxiliary space:   O(1)
 */
export default function selectionSort(input) {
const array = input;

  for (let i = 0; i < array.length - 1; i++) {
    let minimumIndex = i;

    for (let j = i + 1; j < array.length; j++) {
      if (array[j] < array[minimumIndex]) {
        minimumIndex = j;
      }
    }

    if (minimumIndex !== i) {
      [array[i], array[minimumIndex]] = [
        array[minimumIndex],
        array[i],
      ];
    }
  }

  return array;
}