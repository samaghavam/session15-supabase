import { useEffect, useState } from "react";
import TaskForm from "./TaskForm";
import { supabase } from "../supabase-client";
import { toast } from "react-toastify";
import TaskItem from "./TaskItem";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const getData = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) {
      toast.error("could not get tasks");
    }
    setTasks(data);
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4">
      <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-center text-indigo-700 mb-6">
          ✅ Task Manager
        </h2>
        <TaskForm />
        <ul className="space-y-6">
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TaskManager;
