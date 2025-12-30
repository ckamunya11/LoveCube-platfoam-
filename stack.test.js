const Stack = require('./stack');

describe('Stack', () => {
  let stack;

  beforeEach(() => {
    stack = new Stack();
  });

  test('should create an empty stack', () => {
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
  });

  test('should push elements to the stack', () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);
    expect(stack.size()).toBe(3);
    expect(stack.isEmpty()).toBe(false);
  });

  test('should pop elements from the stack', () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);
    expect(stack.pop()).toBe(3);
    expect(stack.pop()).toBe(2);
    expect(stack.size()).toBe(1);
  });

  test('should return undefined when popping from empty stack', () => {
    expect(stack.pop()).toBeUndefined();
  });

  test('should peek at the top element without removing it', () => {
    stack.push(1);
    stack.push(2);
    expect(stack.peek()).toBe(2);
    expect(stack.size()).toBe(2);
  });

  test('should return undefined when peeking at empty stack', () => {
    expect(stack.peek()).toBeUndefined();
  });

  test('should clear all elements from the stack', () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);
    stack.clear();
    expect(stack.isEmpty()).toBe(true);
    expect(stack.size()).toBe(0);
  });

  test('should print stack elements', () => {
    stack.push(1);
    stack.push(2);
    stack.push(3);
    expect(stack.print()).toBe('1,2,3');
  });

  test('should handle different data types', () => {
    stack.push('hello');
    stack.push(42);
    stack.push({ key: 'value' });
    stack.push([1, 2, 3]);
    expect(stack.size()).toBe(4);
    expect(stack.pop()).toEqual([1, 2, 3]);
    expect(stack.pop()).toEqual({ key: 'value' });
  });
});
