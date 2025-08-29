// 8.  *Intersection*;

// Given two (singly) linked lists, determine if the two lists intersect.
// Return the first intersecting node. Note that the intersection is defined
// based on reference, not value.

import { LinkedList } from './10_LinkedList';

export type Node<T> = {
	value: T;
	next?: Node<T>;
};

export default function intersection<T>(
	list1: Node<T> | undefined,
	list2: Node<T> | undefined,
): Node<T> | undefined {
	const li1 = new LinkedList<T>(list1);
	const li2 = new LinkedList<T>(list2);

	const values = new Set<T>();

	li1.visit((node) => {
		values.add(node.value);
	});

	let firstNode: Node<T> | undefined;

	li2.visit((node) => {
		if (values.has(node.value) && !firstNode) firstNode = node;
	});

	return firstNode;
}
