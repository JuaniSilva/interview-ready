// 2.  *Return Kth to Last*:

// Implement an algorithm to find the kth to last element of a singly linked list.

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function kthToLast<T>(
	head: Node<T>,
	k: number,
): Node<T> | undefined {
	if (k < 1) return undefined;

	const linkedList: LinkedList<T> = new LinkedList(head);

	const length = linkedList.length();

	if (length === k) return linkedList.head;

	let nodeToReturn: Node<T> | undefined;
	linkedList.visit((node, index) => {
		if (k === length - index) nodeToReturn = node;
	});

	return nodeToReturn;
}
