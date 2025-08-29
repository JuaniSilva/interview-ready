// 1. *Remove Dups*:

// Write code to remove duplicates from an unsorted linked list. FOLLOW UP
// How would you solve this problem if a temporary buffer is not allowed?
//
// 1 -> 2 -> 2-> 2 -> 4

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function removeDups<T>(head?: Node<T>): Node<T> | undefined {
	let pointer = head;

	while (pointer && pointer.next) {
		const { value } = pointer;
		const next = pointer.next;

		if (value === next.value) {
			pointer.next = next.next;
		} else {
			pointer = pointer.next;
		}
	}

	return head;
}
