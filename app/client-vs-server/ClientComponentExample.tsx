"use client";

import { useState } from "react";
import { Button, Divider } from "@nextui-org/react";

// This is a Client Component (has "use client" directive)
// It can use hooks and handle user interactions

export default function ClientComponentExample() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Click the button to interact!");
  const [IsAdmin, setIsAdmin] = useState(false);

  const handleIncrement = () => {
    setCount(count + 1);
    setMessage(
      `You've clicked ${count + 1} time${count + 1 !== 1 ? "s" : ""}!`
    );
  };

  const handleReset = () => {
    setCount(0);
    setMessage("Counter reset! Click again to interact.");
  };

  return (
    <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
      <h3 className="font-bold text-purple-700 dark:text-purple-300 mb-2">
        Interactive Client Component
      </h3>
      <p className="text-purple-600 dark:text-purple-400 mb-4">{message}</p>
      <div className="flex items-center gap-4 mb-4">
        <span className="text-2xl font-bold text-purple-700 dark:text-purple-300">
          Count: {count}
        </span>
      </div>
      <div className="flex gap-2">
        <Button
          color="primary"
          onPress={handleIncrement}
          className="bg-purple-600 hover:bg-purple-700"
        >
          Increment
        </Button>
        <Button color="default" variant="flat" onPress={handleReset}>
          Reset
        </Button>
      </div>
      <p className="text-xs text-purple-500 dark:text-purple-500 mt-4">
        This component uses useState and handles clicks - JavaScript is
        required!
      </p>

      <Divider className="my-4" />

      <div className="mt-4 space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-purple-700 dark:text-purple-300 font-semibold">
            Admin Status:
          </span>
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              IsAdmin
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
            }`}
          >
            {IsAdmin ? "Yes ✓" : "No"}
          </span>
        </div>
        <Button
          color={IsAdmin ? "danger" : "primary"}
          variant={IsAdmin ? "flat" : "solid"}
          onPress={() => setIsAdmin(!IsAdmin)}
          className="w-full sm:w-auto"
        >
          {IsAdmin ? "Remove Admin Status" : "Set User to Admin"}
        </Button>
      </div>
    </div>
  );
}
