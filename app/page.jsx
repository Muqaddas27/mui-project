import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import DataCards from "./components/data";
import  RecentPatients from "./components/recent-patient.jsx";

export default function Home() {
  return (
   <>
  <Navbar />
  <Sidebar/>
  <DataCards/>
  < RecentPatients/>




  </>
  );
}
