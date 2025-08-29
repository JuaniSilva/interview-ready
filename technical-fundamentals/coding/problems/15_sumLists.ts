// 5. *Sum Lists*: You have two numbers represented by a linked list,
// where each node contains a single digit. The digits are stored in reverse order,
// such that the Vs digit is at the head of the list.
// Write a function that adds the two numbers and returns the sum as a linked list.

// ```
// EXAMPLE
// Input: (7-> 1 -> 6) + (5 -> 9 -> 2).That is,617 + 295.
// Output: 2 -> 1 -> 9. That is, 912.
// ```

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function sumLists(
	list1: Node<number> | undefined,
	list2: Node<number> | undefined,
): Node<number> | undefined {
	const linked1 = new LinkedList(list1);
	const linked2 = new LinkedList(list2);
	const sumList = new LinkedList<number>();

	let number1 = '';
	let number2 = '';

	linked1.visit((node) => {
		number1 = node.value + number1;
	});

	linked2.visit((node) => {
		number2 = node.value + number2;
	});
	const newNumber = Number(number1) + Number(number2);

	let stringifiedResult = newNumber.toString();
	for (let i = stringifiedResult.length - 1; i >= 0; i--) {
		const num = stringifiedResult[i];
		sumList.push(Number(num));
	}

	return sumList.head;
}
