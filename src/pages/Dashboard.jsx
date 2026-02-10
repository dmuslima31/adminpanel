import { useNavigate } from "react-router-dom";
import { LogOut, LayoutDashboard, Users, Settings } from "lucide-react"; // предполагаем, что у тебя установлен lucide-react

const Dashboard = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="hidden md:flex md:w-72 flex-col bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl">
        <div className="p-6 border-b border-gray-700/50">
          <h2 className="text-2xl font-bold tracking-tight">Admin Panel</h2>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1">
          <button
            className="flex items-center w-full px-4 py-3 text-gray-300 rounded-lg hover:bg-gray-700/70 hover:text-white transition-all duration-200 group"
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            <span className="font-medium">Dashboard</span>
          </button>

          <button
            className="flex items-center w-full px-4 py-3 text-gray-300 rounded-lg hover:bg-gray-700/70 hover:text-white transition-all duration-200 group"
          >
            <Users className="w-5 h-5 mr-3" />
            <span className="font-medium">Users</span>
          </button>

          <button
            className="flex items-center w-full px-4 py-3 text-gray-300 rounded-lg hover:bg-gray-700/70 hover:text-white transition-all duration-200 group"
          >
            <Settings className="w-5 h-5 mr-3" />
            <span className="font-medium">Settings</span>
          </button>
        </nav>

        <div className="p-4 border-t border-gray-700/50">
          <button
            onClick={logout}
            className="flex items-center w-full px-4 py-3 text-red-300 hover:bg-red-900/30 hover:text-red-100 rounded-lg transition-all duration-200"
          >
            <LogOut className="w-5 h-5 mr-3" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>

            <button
              onClick={logout}
              className="md:hidden flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-gray-50">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Stat Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Users</h3>
              <p className="mt-3 text-4xl font-bold text-gray-900">120</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Orders</h3>
              <p className="mt-3 text-4xl font-bold text-gray-900">87</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Revenue</h3>
              <p className="mt-3 text-4xl font-bold text-emerald-600">$4,560</p>
            </div>
          </div>

          {/* Здесь можно добавить графики, таблицы и т.д. */}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;