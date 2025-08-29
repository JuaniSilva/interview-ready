// 6.  Suppose the digits are stored in forward order. Repeat the above problem.

// ```
// EXAMPLE
// Input: (6 -> 1 -> 7) + (2 -> 9 -> 5).Thatis,617 + 295
// Output:9 -> 1 -> 2,Thatis,912.
// ```

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function sumListsForwardOrder(
	list1: Node<number> | undefined,
	list2: Node<number> | undefined,
): Node<number> | undefined {
	if (!list1 && !list2) return undefined;

	const numList1 = new LinkedList<number>(list1);
	const numList2 = new LinkedList<number>(list2);
	const sumList = new LinkedList<number>();

	let number1 = 0;
	let number2 = 0;

	const list1Length = numList1.length();
	numList1.visit((node, index) => {
		number1 += node.value * 10 ** (list1Length - 1 - index);
	});

	const list2Length = numList2.length();
	numList2.visit((node, index) => {
		number2 += node.value * 10 ** (list2Length - 1 - index);
	});

	const sum = number1 + number2;

	for (const digit of sum.toString()) {
		const num = Number(digit);
		sumList.push(num);
	}
	return sumList.head;
}
