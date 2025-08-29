// 7. *Palindrome*:

// Implement a function to check if a linked list is a palindrome.

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function isPalindrome<T>(head: Node<T> | undefined): boolean {
	const list = new LinkedList(head);
	const length = list.length();
	if (length === 1) return true;

	const leftSide: T[] = [];
	const rightSide: T[] = [];

	const isEven = length % 2 === 0;
	list.visit((node, index) => {
		const middle = Math.floor(length / 2);
		if (isEven || (!isEven && middle !== index)) {
			if (index < middle) {
				leftSide.push(node.value);
			} else {
				rightSide.unshift(node.value);
			}
		}
	});

	const maxLength = Math.max(leftSide.length, rightSide.length);

	for (let i = 0; i < maxLength; i++) {
		if (leftSide[i] !== rightSide[i]) return false;
	}

	return true;
}
