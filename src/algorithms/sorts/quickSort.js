/**
 * Quick Sort
 *
 * Uses the last element as the pivot and partitions
 * the array around it.
 *
 * Best/Average: O(n log n)
 * Worst:        O(n²)
 * Auxiliary space: O(log n) average, O(n) worst case
 *                due to recursion.
 */

export default function quickSort(input) {
  const array = input;

  function partition(low, high) {
    const pivot = array[high];
    let boundary = low;

    for (let current = low; current < high; current++) {
      if (array[current] <= pivot) {
        [array[boundary], array[current]] = [
          array[current],
          array[boundary],
        ];

        boundary++;
      }
    }

    [array[boundary], array[high]] = [
      array[high],
      array[boundary],
    ];

    return boundary;
  }

  function sort(low, high) {
    if (low >= high) {
      return;
    }

    const pivotIndex = partition(low, high);

    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  }

  sort(0, array.length - 1);

  return array;
}