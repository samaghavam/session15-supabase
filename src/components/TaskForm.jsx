import { useForm } from "react-hook-form";
import InputField from "./shared/InputField";
import { supabase } from "../supabase-client";
import { toast } from "react-toastify";

function TaskForm() {
  const { register, handleSubmit, reset } = useForm();
  const onSubmit = async (data) => {
    const { error } = await supabase.from("tasks").insert(data).single();
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("data added!");
    reset();
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mb-8 space-y-4 bg-gray-50 p-4 rounded-xl shadow-inner"
    >
      <InputField
        placeholder="Title"
        label="Task Title"
        type="text"
        {...register("title")}
      />
      <InputField
        {...register("description")}
        placeholder="description"
        label="Task Description"
        type="text"
      />
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white font-semibold rounded-lg px-4 py-2 hover:bg-indigo-700 transition"
      >
        ➕ Add Task
      </button>
    </form>
  );
}

export default TaskForm;
