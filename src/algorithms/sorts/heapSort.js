/**
 * Heap Sort
 *
 * Builds a max heap and repeatedly moves its maximum
 * element into its final position.
 *
 * Best/Average/Worst: O(n log n)
 * Auxiliary space:   O(1), using iterative sift-down.
 */

export default function heapSort(input) {
const array = input;

  function siftDown(root, end) {
    while (true) {
      const leftChild = 2 * root + 1;
      const rightChild = leftChild + 1;

      let largest = root;

      if (
        leftChild <= end &&
        array[leftChild] > array[largest]
      ) {
        largest = leftChild;
      }

      if (
        rightChild <= end &&
        array[rightChild] > array[largest]
      ) {
        largest = rightChild;
      }

      if (largest === root) {
        return;
      }

      [array[root], array[largest]] = [
        array[largest],
        array[root],
      ];

      root = largest;
    }
  }

  // Build the max heap.
  for (
    let root = Math.floor(array.length / 2) - 1;
    root >= 0;
    root--
  ) {
    siftDown(root, array.length - 1);
  }

  // Move each maximum element to its final position.
  for (let end = array.length - 1; end > 0; end--) {
    [array[0], array[end]] = [
      array[end],
      array[0],
    ];

    siftDown(0, end - 1);
  }

  return array;
}