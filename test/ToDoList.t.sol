// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "forge-std/Test.sol";
import {TodoList} from "../src/ToDoList.sol";

contract TodoListTest is Test {
    TodoList public todo;
    address private owner;
    address private villain;

    function setUp() public {
        todo = new TodoList();
        owner = makeAddr("owner");
        villain = address(234);
    }


    function testAddTask() public {
        vm.startPrank(owner);
        console.log(owner);
        string memory content = "Test Task";
        todo.addTask(content);
        assertEq(todo.getMyTask()[0].content, content);
        vm.stopPrank();
    }

    function testAddTaskAdvanced() public {
        // Owner do this
        // Owner yang menjalankan
        vm.prank(owner);
        console.log(owner);
        string memory content = "Konten Baru";
        todo.addTask(content);

        // Villain yang menjalankan
        vm.prank(villain);
        console.log(villain);
        assertEq(todo.getTaskCount(), 0);
    }
    

    function testToggleCompleted() public {
        // Owner membuat task dan menyelesaikanya
        // untuk vm.prank sendiri itu membuat simulasi user berinteraksi
        vm.prank(owner);
        todo.addTask("Test Task");

        vm.prank(owner);
        todo.toggleCompleted(0);

        vm.prank(owner);
        assertEq(todo.getMyTask()[0].completed, true);

    }


    function testRevertInvalidTaskIndex() public {

        vm.startPrank(owner);
        todo.addTask("Test Task");

        vm.expectRevert("Invalid task index");
        todo.toggleCompleted(1);
        vm.stopPrank();
    }
}
