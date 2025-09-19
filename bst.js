// Utility function: pretty print
const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) return;
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};

// Node class
class Node {
  constructor(data = null, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

// Tree class
class Tree {
  constructor(array) {
    const sortedArray = [...new Set(array.sort((a, b) => a - b))]; // ensure sorted & unique
    this.root = this.buildTree(sortedArray, 0, sortedArray.length - 1);
  }

  buildTree(array, start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const root = new Node(array[mid]);
    root.left = this.buildTree(array, start, mid - 1);
    root.right = this.buildTree(array, mid + 1, end);
    return root;
  }

  // Public insert method
  insert(value) {
    this.root = this._insert(this.root, value);
  }
  _insert(root, value) {
    if (root === null) return new Node(value);
    if (value > root.data) root.right = this._insert(root.right, value);
    else if (value < root.data) root.left = this._insert(root.left, value);
    return root;
  }

  // Public delete method
  delete(value) {
    this.root = this._delete(this.root, value);
  }
  _delete(root, value) {
    if (root === null) return root;
    if (value < root.data) root.left = this._delete(root.left, value);
    else if (value > root.data) root.right = this._delete(root.right, value);
    else {
      if (!root.left) return root.right;
      if (!root.right) return root.left;
      root.data = this.minValue(root.right);
      root.right = this._delete(root.right, root.data);
    }
    return root;
  }

  minValue(root) {
    let min = root.data;
    while (root.left !== null) {
      min = root.left.data;
      root = root.left;
    }
    return min;
  }

  find(value, root = this.root) {
    if (root === null) return null;
    if (root.data === value) return root;
    if (value < root.data) return this.find(value, root.left);
    else return this.find(value, root.right);
  }

  // Iterative BFS
  levelOrderForEach(callback) {
    if (!this.root) return;
    const queue = [this.root];
    let i = 0;
    while (i < queue.length) {
      const node = queue[i++];
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  inOrderForEach(callback, node = this.root) {
    if (node === null) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (node === null) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach(callback, node = this.root) {
    if (node === null) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  // Optimized balance check (O(n))
  isBalanced(node = this.root) {
    const check = n => {
      if (!n) return 0; // height
      const lh = check(n.left);
      if (lh === -1) return -1;
      const rh = check(n.right);
      if (rh === -1) return -1;
      if (Math.abs(lh - rh) > 1) return -1;
      return Math.max(lh, rh) + 1;
    };
    return check(node) !== -1;
  }

  rebalance() {
    const values = [];
    this.inOrderForEach(node => values.push(node.data));
    this.root = this.buildTree(values, 0, values.length - 1);
    return this.root;
  }
}

// Utility: generate random array of numbers < 100
function generateRandomArray(size = 10) {
  const arr = [];
  while (arr.length < size) {
    arr.push(Math.floor(Math.random() * 100));
  }
  return arr;
}

// =============== DRIVER SCRIPT ===============
const randomArray = generateRandomArray(10);
console.log("Random input array:", randomArray);

const bst = new Tree(randomArray);
console.log("\nInitial tree:");
prettyPrint(bst.root);

// Check balance
console.log("\nIs tree balanced?", bst.isBalanced());

// Print traversals
console.log("\nLevel-order:");
bst.levelOrderForEach(node => console.log(node.data));

console.log("\nPre-order:");
bst.preOrderForEach(node => console.log(node.data));

console.log("\nPost-order:");
bst.postOrderForEach(node => console.log(node.data));

console.log("\nIn-order:");
bst.inOrderForEach(node => console.log(node.data));

// Unbalance the tree by inserting >100
bst.insert(150);
bst.insert(200);
bst.insert(300);

console.log("\nTree after unbalancing inserts:");
prettyPrint(bst.root);

console.log("Is tree balanced?", bst.isBalanced());

// Rebalance
bst.rebalance();
console.log("\nTree after rebalancing:");
prettyPrint(bst.root);

console.log("Is tree balanced?", bst.isBalanced());

// Traversals again
console.log("\nLevel-order:");
bst.levelOrderForEach(node => console.log(node.data));

console.log("\nPre-order:");
bst.preOrderForEach(node => console.log(node.data));

console.log("\nPost-order:");
bst.postOrderForEach(node => console.log(node.data));

console.log("\nIn-order:");
bst.inOrderForEach(node => console.log(node.data));
