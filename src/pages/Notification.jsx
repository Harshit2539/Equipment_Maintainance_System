import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Search,
  Filter,
  Download,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
  Clock,
  Plus
} from "lucide-react";

const NotificationsTable = () => {
  const [notifications, setNotifications] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Load dummy notification data
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setNotifications([
        {
          id: 1,
          notificationId: "NOT-001",
          equipment: "EQ-1001",
          equipmentDesc: "Transformer A",
          location: "LOC-21",
          locationDesc: "Main Grid Station",
          department: "Maintenance",
          installedOn: "2021-04-12",
          notifDesc: "Overheating issue detected",
          status: "pending",
          priority: "high",
          createdAt: "2023-12-15 10:30",
          assignedTo: "John Doe"
        },
        {
          id: 2,
          notificationId: "NOT-002",
          equipment: "EQ-1002",
          equipmentDesc: "Circuit Breaker B",
          location: "LOC-15",
          locationDesc: "Control Room",
          department: "Operations",
          installedOn: "2020-11-05",
          notifDesc: "Frequent tripping observed",
          status: "in-progress",
          priority: "medium",
          createdAt: "2023-12-14 14:22",
          assignedTo: "Sarah Wilson"
        },
        {
          id: 3,
          notificationId: "NOT-003",
          equipment: "EQ-1003",
          equipmentDesc: "Generator C",
          location: "LOC-30",
          locationDesc: "Backup Facility",
          department: "Power",
          installedOn: "2019-08-20",
          notifDesc: "Unusual vibration detected during operation",
          status: "completed",
          priority: "low",
          createdAt: "2023-12-13 09:15",
          assignedTo: "Mike Chen"
        },
        {
          id: 4,
          notificationId: "NOT-004",
          equipment: "EQ-1004",
          equipmentDesc: "Switchgear D",
          location: "LOC-18",
          locationDesc: "Substation Alpha",
          department: "Maintenance",
          installedOn: "2022-01-30",
          notifDesc: "Cooling system malfunction",
          status: "pending",
          priority: "high",
          createdAt: "2023-12-15 16:45",
          assignedTo: "Emily Davis"
        },
        {
          id: 5,
          notificationId: "NOT-005",
          equipment: "EQ-1005",
          equipmentDesc: "Voltage Regulator E",
          location: "LOC-25",
          locationDesc: "Distribution Center",
          department: "Operations",
          installedOn: "2021-07-22",
          notifDesc: "Irregular output voltage",
          status: "in-progress",
          priority: "medium",
          createdAt: "2023-12-14 11:20",
          assignedTo: "Robert Brown"
        }
      ]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Filter notifications
  const filteredNotifications = notifications.filter(
    (n) =>
      (n.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.equipmentDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.notificationId.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "all" || n.status === statusFilter) &&
      (departmentFilter === "all" || n.department === departmentFilter)
  );

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "in-progress":
        return <Clock className="w-4 h-4 text-blue-500" />;
      case "pending":
        return <AlertCircle className="w-4 h-4 text-amber-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: "bg-green-100 text-green-800",
      "in-progress": "bg-blue-100 text-blue-800",
      pending: "bg-amber-100 text-amber-800"
    };
    return `px-2 py-1 rounded-full text-xs font-medium ${statusConfig[status] || "bg-gray-100 text-gray-800"}`;
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      high: "bg-red-100 text-red-800",
      medium: "bg-yellow-100 text-yellow-800",
      low: "bg-green-100 text-green-800"
    };
    return `px-2 py-1 rounded-full text-xs font-medium ${priorityConfig[priority] || "bg-gray-100 text-gray-800"}`;
  };

  const handleExport = () => {
    // Simulate export functionality
    alert("Exporting notifications data...");
  };

  const handleCreateNotification = () => {
    // Navigate to create notification page
    alert("Navigate to create notification form");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Notifications Management</h1>
              {/* <p className="text-gray-600 mt-1">Monitor and manage equipment maintenance notifications</p> */}
            </div>
            
            <div className="flex gap-3 mt-4 md:mt-0">
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </button>
              {/* <button
                onClick={handleCreateNotification}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Create Notification
              </button> */}
            </div>
          </div>

          {/* Search and Filters */}
          <div className="mt-6 bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
              <div className="relative w-full lg:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                />
              </div>
              
              <div className="flex gap-3 w-full lg:w-auto">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  <Filter className="w-4 h-4" />
                  Filters
                </button>
              </div>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Departments</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Operations">Operations</option>
                    <option value="Power">Power</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Priorities</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Notifications</p>
                <h3 className="text-2xl font-bold text-gray-900">{notifications.length}</h3>
              </div>
              <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {notifications.filter(n => n.status === "pending").length}
                </h3>
              </div>
              <div className="p-2 rounded-full bg-amber-100 text-amber-600">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {notifications.filter(n => n.status === "in-progress").length}
                </h3>
              </div>
              <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                <Clock className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {notifications.filter(n => n.status === "completed").length}
                </h3>
              </div>
              <div className="p-2 rounded-full bg-green-100 text-green-600">
                <CheckCircle className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Notifications Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                <svg
                  className="w-6 h-6 text-blue-600 animate-spin"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                Loading notifications
              </h3>
              <p className="text-gray-500">
                Please wait while we fetch the data
              </p>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                No notifications found
              </h3>
              <p className="text-gray-500">
                {searchTerm || statusFilter !== "all" || departmentFilter !== "all"
                  ? "Try adjusting your search or filters"
                  : "No notifications available"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Equipment
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Assigned To
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    {/* <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th> */}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredNotifications.map((notification, index) => (
                    <tr key={notification.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-blue-600">
                          {notification.notificationId}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {notification.equipment}
                          </div>
                          <div className="text-xs text-gray-500">
                            {notification.location}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900 max-w-xs truncate">
                          {notification.notifDesc}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-900">
                          {notification.department}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={getPriorityBadge(notification.priority)}>
                          {notification.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(notification.status)}
                          <span className={getStatusBadge(notification.status)}>
                            {notification.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">
                          {notification.assignedTo}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-xs text-gray-500">
                          {notification.createdAt}
                        </div>
                      </td>
                      {/* <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Eye className="w-4 h-4 text-gray-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Edit className="w-4 h-4 text-blue-600" />
                          </button>
                          <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </button>
                        </div>
                      </td> */}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Pagination */}
        {filteredNotifications.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to{' '}
              <span className="font-medium">{filteredNotifications.length}</span> of{' '}
              <span className="font-medium">{filteredNotifications.length}</span> results
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50">
                Previous
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm bg-blue-600 text-white hover:bg-blue-700">
                1
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm hover:bg-gray-50 disabled:opacity-50">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default NotificationsTable;