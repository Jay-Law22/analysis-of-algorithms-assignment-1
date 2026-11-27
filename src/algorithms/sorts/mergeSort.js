/**
 * Merge Sort
 *
 * Recursively divides an array and merges sorted halves.
 *
 * Best/Average/Worst: O(n log n)
 * Auxiliary space:   O(n)
 */

export default function mergeSort(input) {
  const array = input;
  const temporary = new Array(array.length);

  function sort(left, right) {
    if (left >= right) {
      return;
    }

    const middle = Math.floor((left + right) / 2);

    sort(left, middle);
    sort(middle + 1, right);

    // Merge the two sorted halves.
    let i = left;
    let j = middle + 1;
    let k = left;

    while (i <= middle && j <= right) {
      if (array[i] <= array[j]) {
        temporary[k++] = array[i++];
      } else {
        temporary[k++] = array[j++];
      }
    }

    while (i <= middle) {
      temporary[k++] = array[i++];
    }

    while (j <= right) {
      temporary[k++] = array[j++];
    }

    for (let index = left; index <= right; index++) {
      array[index] = temporary[index];
    }
  }

  sort(0, array.length - 1);

  return array;
}