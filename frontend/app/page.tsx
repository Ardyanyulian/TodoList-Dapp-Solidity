"use client";

import { config } from "./config";
import { TODO_LIST_ABI, TODO_LIST_ADDRESS } from "@/constants";
import {
  useConnection,
  useConnect,
  useDisconnect,
  useConnectors,
  useReadContract,
  useWriteContract,
  useWaitForTransactionReceipt,
  useSwitchChain,
} from "wagmi";
import { useState, useEffect } from "react";
import { sepolia } from "viem/chains";

export default function Home() {
  // CONSTANT DECLARATION
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Constant For Connection Logic
  const connection = useConnection();
  const connectors = useConnectors();
  const connect = useConnect();
  const { chains, mutate } = useSwitchChain();
  const { disconnect } = useDisconnect();
  // Constant for Interaction with Smart Contract
  const getMyTask = useReadContract({
    abi: TODO_LIST_ABI,
    address: TODO_LIST_ADDRESS,
    account: connection.address,
    query: {
      enabled: !!connection.address,
    },
    functionName: "getMyTask",
  });

  const getMyTaskCount = useReadContract({
    abi: TODO_LIST_ABI,
    address: TODO_LIST_ADDRESS,
    account: connection.address,
    query: {
      enabled: !!connection.address,
    },
    functionName: "getTaskCount",
  });

  const {
    data: hash,
    writeContract,
    isPending: isWaitingforWallet,
  } = useWriteContract();

  // Helper Variable
  const [taskText, setTaskText] = useState("");
  const { isLoading: isSettling, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    });

  useEffect(() => {
    if (isConfirmed) {
      getMyTask.refetch();
      getMyTaskCount.refetch();
    }
    if (getMyTask.data) {
      getMyTask.data?.forEach((task, index) => {
        console.log(`Task #${index}: ${task.content} [${task.completed}]`);
      });
    }
  }, [isConfirmed, getMyTask.data]);

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6 font-sans">
      <div className="max-w-2xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-2xl">
        {/* Header Section */}
        <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-6">
          <h1 className="text-2xl font-bold tracking-tight">System Status</h1>
          {!mounted ? (
            <span className="animate-pulse text-zinc-500">
              Loading System...
            </span>
          ) : connection.status === "connected" ? (
            <div className="flex items-center gap-4">
              <span className="flex h-3 w-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.7)]"></span>
              <button
                onClick={() => disconnect()}
                className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition-all border border-red-500/20"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <span className="text-red-500 text-sm font-bold">Offline</span>
          )}
        </div>

        {!mounted ? null : connection.status === "connected" ? (
          <div className="flex flex-col gap-8">
            {/* Wrong Network Warning */}
            {connection.chainId !== sepolia.id && (
              <div className="bg-amber-500/10 border border-amber-500/20 p-4 rounded-xl flex items-center justify-between">
                <p className="text-amber-500 text-sm">
                  Wrong network (ID: {connection.chainId}). Switch to{" "}
                  <strong>Sepolia</strong>.
                </p>
                <button
                  onClick={() => mutate({ chainId: sepolia.id })}
                  className="bg-amber-500 text-black px-4 py-1.5 rounded-lg text-xs font-bold hover:bg-amber-400 transition-colors"
                >
                  Switch Network
                </button>
              </div>
            )}

            {/* Action Status (Condition) */}
            {(isWaitingforWallet || isSettling) && (
              <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-lg flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-blue-400 text-sm font-medium">
                  {isWaitingforWallet
                    ? "Waiting for Wallet Permission..."
                    : "Writing in Block, Please Wait..."}
                </p>
              </div>
            )}

            {/* Add Task Section */}
            <div className="bg-zinc-800/30 p-6 rounded-xl border border-zinc-800 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">
                  New Assignment
                </h3>
                <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400">
                  Total: {getMyTaskCount.data?.toString() || "0"}
                </span>
              </div>
              <div className="flex gap-3">
                <input
                  placeholder="What needs to be done?"
                  onChange={(e) => setTaskText(e.target.value)}
                  value={taskText}
                  className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-all text-white placeholder:text-zinc-600"
                />
                <button
                  disabled={
                    isWaitingforWallet || isSettling || !taskText.trim()
                  }
                  onClick={() => {
                    writeContract({
                      abi: TODO_LIST_ABI,
                      address: TODO_LIST_ADDRESS,
                      functionName: "addTask",
                      args: [taskText],
                    });
                    setTaskText("");
                  }}
                  className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-800 disabled:text-zinc-500 px-6 py-2 rounded-lg font-bold transition-all shadow-lg shadow-blue-900/20"
                >
                  Add Task
                </button>
              </div>
            </div>

            {/* Task List Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider">
                Active Tasks
              </h3>
              {getMyTask.isLoading ? (
                <div className="text-center py-8 text-zinc-600">
                  Syncing with Blockchain...
                </div>
              ) : getMyTask.data?.filter((t) => !t.completed).length === 0 ? (
                <div className="text-center py-10 bg-zinc-800/10 border-2 border-dashed border-zinc-800 rounded-2xl text-zinc-500">
                  No active tasks found. Time to relax!
                </div>
              ) : (
                <div className="grid gap-3">
                  {getMyTask.data
                    ?.map((task, index) => ({ ...task, originalIndex: index }))
                    .filter((task) => !task.completed)
                    .map((task) => (
                      <div
                        key={task.originalIndex}
                        className="bg-zinc-800/50 p-4 rounded-xl border border-zinc-700 flex justify-between items-center hover:border-zinc-500 transition-all group"
                      >
                        <div>
                          <p className="text-zinc-500 text-[10px] font-mono uppercase">
                            ID-{task.originalIndex}
                          </p>
                          <p className="text-white font-medium group-hover:text-blue-400 transition-colors">
                            {task.content}
                          </p>
                        </div>
                        <button
                          disabled={isWaitingforWallet || isSettling}
                          onClick={() =>
                            writeContract({
                              abi: TODO_LIST_ABI,
                              address: TODO_LIST_ADDRESS,
                              functionName: "toggleCompleted",
                              args: [BigInt(task.originalIndex)],
                            })
                          }
                          className="opacity-0 group-hover:opacity-100 bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg"
                        >
                          Finish
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Connect Wallet View */
          <div className="text-center py-12">
            <h2 className="text-xl font-bold mb-6 text-zinc-400">
              Please Connect Your Wallet
            </h2>
            <div className="flex flex-col gap-3 max-w-xs mx-auto">
              {connectors.map((connector) => (
                <button
                  key={connector.uid}
                  onClick={() => connect.mutate({ connector })}
                  className="bg-zinc-100 hover:bg-white text-zinc-900 p-3 rounded-xl font-bold transition-all active:scale-95"
                >
                  Use {connector.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
