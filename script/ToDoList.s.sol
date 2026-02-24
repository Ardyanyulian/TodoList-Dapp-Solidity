// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.20;

// testing deployment in sepolia

import {Script} from "forge-std/Script.sol";
import {TodoList} from "../src/ToDoList.sol";
import "forge-std/Test.sol";

contract DeployTodoList is Script, Test {
    function run() public {
        vm.startBroadcast();

        TodoList todo = new TodoList();
        console.log("Todo List deployed");
        console.log("The Contract Address : ", address(todo));

        vm.stopBroadcast();
    }
}
