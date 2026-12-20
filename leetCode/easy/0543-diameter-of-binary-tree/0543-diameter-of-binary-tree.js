/**
 * @param {TreeNode | null} root
 * @return {number}
 */
var diameterOfBinaryTree = function (root) {
    if (!root) return 0;

    const depthMap = new Map();
    const stack = [[root, false]];
    let maxDiameter = 0;

    while (stack.length > 0) {
        const [node, visited] = stack.pop();

        if (visited) {
            const leftDepth = depthMap.get(node.left) || 0;
            const rightDepth = depthMap.get(node.right) || 0;
            maxDiameter = Math.max(maxDiameter, leftDepth + rightDepth);
            depthMap.set(node, 1 + Math.max(leftDepth, rightDepth));
        } else {
            stack.push([node, true]);
            if (node.right) stack.push([node.right, false]);
            if (node.left) stack.push([node.left, false]);
        }
    }

    return maxDiameter;
};