/**
 * @param {TreeNode | null} root
 * @return {number[]}
 */
var postorderTraversal = function (root) {
    if (!root) return [];

    const stack = [root];
    const values = [];

    while (stack.length > 0) {
        const node = stack.pop();
        values.push(node.val);

        if (node.left) stack.push(node.left);
        if (node.right) stack.push(node.right);
    }

    return values.reverse();
};