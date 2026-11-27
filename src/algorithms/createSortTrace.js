function record(steps, array, message, active = [], sorted = [], action = "compare") {
  steps.push({
    array: [...array],
    message,
    active: [...active],
    sorted: [...sorted],
    action,
  });
}

function traceBubbleSort(array, steps) {
  const sorted = new Set();

  for (let end = array.length - 1; end > 0; end--) {
    let swapped = false;

    for (let i = 0; i < end; i++) {
      record(
        steps,
        array,
        `Compare ${array[i]} and ${array[i + 1]}.`,
        [i, i + 1],
        [...sorted],
        "compare"
      );

      if (array[i] > array[i + 1]) {
        [array[i], array[i + 1]] = [
          array[i + 1],
          array[i],
        ];

        swapped = true;

        record(
          steps,
          array,
          `Swap ${array[i + 1]} and ${array[i]}.`,
          [i, i + 1],
          [...sorted],
          "swap"
        );
      }
    }

    sorted.add(end);

    record(
      steps,
      array,
      `${array[end]} is now in its final position.`,
      [end],
      [...sorted],
      "placed"
    );

    if (!swapped) {
      for (let i = 0; i < end; i++) {
        sorted.add(i);
      }

      break;
    }
  }
}

function traceSelectionSort(array, steps) {
  const sorted = new Set();

  for (let i = 0; i < array.length - 1; i++) {
    let minimumIndex = i;

    record(
      steps,
      array,
      `Find the minimum in the unsorted portion, starting at ${array[i]}.`,
      [i],
      [...sorted],
      "pivot"
    );

    for (let j = i + 1; j < array.length; j++) {
      record(
        steps,
        array,
        `Compare ${array[j]} with the current minimum ${array[minimumIndex]}.`,
        [j, minimumIndex],
        [...sorted],
        "compare"
      );

      if (array[j] < array[minimumIndex]) {
        minimumIndex = j;

        record(
          steps,
          array,
          `${array[minimumIndex]} is the new minimum.`,
          [minimumIndex],
          [...sorted],
          "pivot"
        );
      }
    }

    if (minimumIndex !== i) {
      const oldValue = array[i];

      [array[i], array[minimumIndex]] = [
        array[minimumIndex],
        array[i],
      ];

      record(
        steps,
        array,
        `Place the minimum ${array[i]} at position ${i}; ${oldValue} moves to position ${minimumIndex}.`,
        [i, minimumIndex],
        [...sorted],
        "swap"
      );
    }

    sorted.add(i);

    record(
      steps,
      array,
      `Position ${i + 1} is now sorted.`,
      [i],
      [...sorted],
      "placed"
    );
  }
}

function traceInsertionSort(array, steps) {
  for (let i = 1; i < array.length; i++) {
    const key = array[i];
    let j = i - 1;

    record(
      steps,
      array,
      `Take ${key} as the next key to insert.`,
      [i],
      [],
      "pivot"
    );

    while (j >= 0) {
      record(
        steps,
        array,
        `Compare ${array[j]} with the key ${key}.`,
        [j, j + 1],
        [],
        "compare"
      );

      if (array[j] <= key) {
        break;
      }

      array[j + 1] = array[j];

      record(
        steps,
        array,
        `Shift ${array[j + 1]} one position to the right.`,
        [j, j + 1],
        [],
        "swap"
      );

      j--;
    }

    array[j + 1] = key;

    record(
      steps,
      array,
      `Insert ${key} at position ${j + 1}.`,
      [j + 1],
      [],
      "placed"
    );
  }
}

function traceQuickSort(array, steps) {
  const sorted = new Set();

  function partition(low, high) {
    const pivot = array[high];
    let boundary = low;

    record(
      steps,
      array,
      `Choose ${pivot} as the pivot.`,
      [high],
      [...sorted],
      "pivot"
    );

    for (let current = low; current < high; current++) {
      record(
        steps,
        array,
        `Compare ${array[current]} with pivot ${pivot}.`,
        [current, high],
        [...sorted],
        "compare"
      );

      if (array[current] <= pivot) {
        if (boundary !== current) {
          [array[boundary], array[current]] = [
            array[current],
            array[boundary],
          ];

          record(
            steps,
            array,
            `Move ${array[boundary]} to the left partition.`,
            [boundary, current],
            [...sorted],
            "swap"
          );
        }

        boundary++;
      }
    }

    [array[boundary], array[high]] = [
      array[high],
      array[boundary],
    ];

    sorted.add(boundary);

    record(
      steps,
      array,
      `Place pivot ${pivot} in its final position.`,
      [boundary],
      [...sorted],
      "placed"
    );

    return boundary;
  }

  function sort(low, high) {
    if (low > high) {
      return;
    }

    if (low === high) {
      sorted.add(low);
      return;
    }

    const pivotIndex = partition(low, high);

    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  }

  sort(0, array.length - 1);
}

function traceHeapSort(array, steps) {
  const sorted = new Set();

  function siftDown(root, end) {
    while (true) {
      const leftChild = 2 * root + 1;
      const rightChild = leftChild + 1;

      let largest = root;

      if (leftChild <= end) {
        record(
          steps,
          array,
          `Compare ${array[root]} with left child ${array[leftChild]}.`,
          [root, leftChild],
          [...sorted],
          "compare"
        );

        if (array[leftChild] > array[largest]) {
          largest = leftChild;
        }
      }

      if (rightChild <= end) {
        record(
          steps,
          array,
          `Compare the current largest with right child ${array[rightChild]}.`,
          [largest, rightChild],
          [...sorted],
          "compare"
        );

        if (array[rightChild] > array[largest]) {
          largest = rightChild;
        }
      }

      if (largest === root) {
        return;
      }

      [array[root], array[largest]] = [
        array[largest],
        array[root],
      ];

      record(
        steps,
        array,
        `Swap ${array[largest]} and ${array[root]} to restore the heap.`,
        [root, largest],
        [...sorted],
        "swap"
      );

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

  record(
    steps,
    array,
    "The max heap is ready. Its largest element is at the root.",
    [0],
    [...sorted],
    "pivot"
  );

  // Extract the maximum repeatedly.
  for (let end = array.length - 1; end > 0; end--) {
    [array[0], array[end]] = [
      array[end],
      array[0],
    ];

    sorted.add(end);

    record(
      steps,
      array,
      `${array[end]} is placed at the end of the sorted portion.`,
      [0, end],
      [...sorted],
      "placed"
    );

    siftDown(0, end - 1);
  }
}

function traceMergeSort(array, steps) {
  function sort(left, right) {
    if (left >= right) {
      return;
    }

    const middle = Math.floor((left + right) / 2);

    record(
      steps,
      array,
      `Divide the range from positions ${left + 1} to ${right + 1}.`,
      [left, middle, right],
      [],
      "pivot"
    );

    sort(left, middle);
    sort(middle + 1, right);

    const merged = [];

    let i = left;
    let j = middle + 1;

    while (i <= middle && j <= right) {
      record(
        steps,
        array,
        `Compare ${array[i]} from the left half with ${array[j]} from the right half.`,
        [i, j],
        [],
        "compare"
      );

      if (array[i] <= array[j]) {
        merged.push(array[i++]);
      } else {
        merged.push(array[j++]);
      }
    }

    while (i <= middle) {
      merged.push(array[i++]);
    }

    while (j <= right) {
      merged.push(array[j++]);
    }

    for (let k = 0; k < merged.length; k++) {
      array[left + k] = merged[k];

      record(
        steps,
        array,
        `Write ${merged[k]} into position ${left + k + 1} of the merged range.`,
        [left + k],
        [],
        "merge"
      );
    }

    record(
      steps,
      array,
      `The range from positions ${left + 1} to ${right + 1} is now sorted.`,
      Array.from(
        { length: right - left + 1 },
        (_, index) => left + index
      ),
      [],
      "placed"
    );
  }

  sort(0, array.length - 1);
}

export default function createSortTrace(slug, input) {
  const array = [...input];

  const steps = [];

  record(
    steps,
    array,
    "Start with the unsorted input array.",
    [],
    [],
    "start"
  );

  switch (slug) {
    case "bubble-sort":
      traceBubbleSort(array, steps);
      break;

    case "quick-sort":
      traceQuickSort(array, steps);
      break;

    case "selection-sort":
      traceSelectionSort(array, steps);
      break;

    case "heap-sort":
      traceHeapSort(array, steps);
      break;

    case "insertion-sort":
      traceInsertionSort(array, steps);
      break;

    case "merge-sort":
      traceMergeSort(array, steps);
      break;

    default:
      throw new Error(`Unknown sorting algorithm: ${slug}`);
  }

  record(
    steps,
    array,
    "Sorting complete. The array is now in ascending order.",
    [],
    array.map((_, index) => index),
    "done"
  );

  return steps;
}