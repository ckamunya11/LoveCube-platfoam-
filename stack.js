/**
 * Stack Data Structure Implementation
 * LIFO (Last In, First Out) principle
 */
class Stack {
  constructor() {
    this.items = [];
  }

  /**
   * Add element to the top of the stack
   * @param {*} element - Element to add
   */
  push(element) {
    this.items.push(element);
  }

  /**
   * Remove and return the top element from the stack
   * @returns {*} The removed element, or undefined if stack is empty
   */
  pop() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items.pop();
  }

  /**
   * View the top element without removing it
   * @returns {*} The top element, or undefined if stack is empty
   */
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * Check if the stack is empty
   * @returns {boolean} True if empty, false otherwise
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Get the number of elements in the stack
   * @returns {number} The size of the stack
   */
  size() {
    return this.items.length;
  }

  /**
   * Clear all elements from the stack
   */
  clear() {
    this.items = [];
  }

  /**
   * Print the stack elements
   * @returns {string} String representation of the stack
   */
  print() {
    return this.items.toString();
  }
}

module.exports = Stack;
