import SideBar from "../components/SideBar"
import Dashboard from "../components/Dashboard"

function HomePage() {
  return (
    <div className="bg-[#0D1520] text-white h-screen flex">
      <div className="ml-5  h-screen flex">
            <SideBar />
      </div>
      <div className="mr-5 w-full flex">
        <Dashboard />
      </div>
    </div>
    
  )
}

export default HomePage