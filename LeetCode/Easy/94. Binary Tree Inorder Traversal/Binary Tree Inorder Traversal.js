/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var inorderTraversal = function (root) {
    /*
     * 왼쪽 끝까지 내려가며 만난 노드를 스택에 쌓아 두면, pop 할 때 가장 깊은 왼쪽 노드부터 꺼내져
     * 현재 노드의 값을 기록한 직후 오른쪽 서브트리로 넘어가는 Left -> Node -> Right 순서가 만들어진다.
     */
    const result = [];
    const stack = [];
    let current = root;

    while (current !== null || stack.length > 0) {
        while (current !== null) {
            stack.push(current);
            current = current.left;
        }

        current = stack.pop();
        result.push(current.val);
        current = current.right;
    }

    return result;
};