# LoveCube-platfoam-

A simple and efficient Stack data structure implementation in JavaScript.

## Features

- **LIFO (Last In, First Out)** principle
- Clean and intuitive API
- Comprehensive test coverage
- Supports any data type

## Installation

```bash
npm install
```

## Usage

```javascript
const Stack = require('./stack');

// Create a new stack
const stack = new Stack();

// Push elements
stack.push(1);
stack.push(2);
stack.push(3);

// Peek at top element
console.log(stack.peek()); // 3

// Pop elements
console.log(stack.pop()); // 3
console.log(stack.pop()); // 2

// Check size
console.log(stack.size()); // 1

// Check if empty
console.log(stack.isEmpty()); // false

// Clear the stack
stack.clear();
console.log(stack.isEmpty()); // true
```

## API Reference

### `push(element)`
Add an element to the top of the stack.

### `pop()`
Remove and return the top element. Returns `undefined` if stack is empty.

### `peek()`
View the top element without removing it. Returns `undefined` if stack is empty.

### `isEmpty()`
Check if the stack is empty. Returns `true` or `false`.

### `size()`
Get the number of elements in the stack.

### `clear()`
Remove all elements from the stack.

### `print()`
Get a string representation of the stack elements.

## Running Tests

```bash
npm test
```

## License

MIT