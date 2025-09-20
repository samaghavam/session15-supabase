
import { ToastContainer } from "react-toastify";
import Navbar from "../components/shared/Navbar";
import TaskManager from "../components/TaskManager";

const HomePage = () => {
  return (
    <>
    <ToastContainer />
      <Navbar />
      <TaskManager />
    </>
  );
};
export default HomePage;
