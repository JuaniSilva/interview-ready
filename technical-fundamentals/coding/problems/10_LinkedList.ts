// 10. *Implement a Linked List*;

// Create the data structure with the corresponding initial functions:

export type Node<T> = {
	next?: Node<T> | undefined;
	value: T;
};

export class LinkedList<T> {
	head: Node<T> | undefined;
	tail: Node<T> | undefined;

	constructor(head?: Node<T>) {
		if (head) {
			this.head = head;
			this.tail = head;
		}
	}

	push(value: T) {
		if (!this.tail) {
			this.head = { value };
			this.tail = this.head;
		} else {
			this.tail.next = { value };
			this.tail = this.tail.next;
		}
		return this;
	}

	filter(fn: (node: Node<T>, index: number) => boolean): LinkedList<T> {
		let p = this.head;
		const list = new LinkedList<T>();
		let index = 0;
		while (p) {
			const result = fn(p, index);
			if (result) list.push(p.value);
			p = p.next;
			index++;
		}
		return list;
	}
	visit(fn: (node: Node<T>, index: number) => any): LinkedList<T> {
		let p = this.head;
		let index = 0;
		while (p) {
			if (fn(p, index)) break;
			p = p.next;
			index++;
		}
		return this;
	}
	remove() {}
	merge(list: LinkedList<T>) {
		if (!this.tail) {
			this.head = list.head;
			this.tail = list.tail;
		} else {
			this.tail.next = list.head;
			this.tail = list.tail;
		}
		return this;
	}
	print() {}

	// extra

	//find(): Node<T> {}
	//get(index: number): Node<T> {}
	//iterator(): LinkedListIterator {}
	length(): number {
		let length = 0;

		this.visit(() => {
			length++;
		});

		return length;
	}
}

const list = new LinkedList();
