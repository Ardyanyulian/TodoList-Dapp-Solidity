// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

struct Task {
    string content;
    bool completed;
}

contract TodoList {
    mapping(address => Task[]) tasks;

    event TaskAdded(address indexed user, string content);
    event TaskStatusToggled(address indexed user, string content);

    function addTask(string memory _content) external {
        tasks[msg.sender].push(Task({content: _content, completed: false}));
        emit TaskAdded(msg.sender, _content);
    }


    function toggleCompleted(uint256 _index) external {
        require(tasks[msg.sender].length > _index, "Invalid task index");
        Task storage task = tasks[msg.sender][_index];
        task.completed = !task.completed;
        emit TaskStatusToggled(msg.sender, task.content);
    }

    function getMyTask() public view returns (Task[] memory) {
        return tasks[msg.sender];
    }

    function getTaskCount() public view returns (uint256) {
        return tasks[msg.sender].length;
    }
}
// contarct address yang terdeploy di internet :  0x30Ca71a2f4f1D8D5957a6C0248A022d611F7A6b1
