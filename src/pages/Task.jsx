import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import {
  Search,
  Filter,
  Download,
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  ClipboardList,
  Play,
  MoreVertical,
  Edit,
  Trash2,
  Eye
} from "lucide-react";

const PMTasksTable = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [frequencyFilter, setFrequencyFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  // Simulate API load
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setTasks([
        {
          id: 1,
          taskId: "PM-001",
          equipment: "EQ-2001",
          equipmentDesc: "Transformer X",
          location: "LOC-45",
          locationDesc: "North Grid Station",
          department: "Maintenance",
          installedOn: "2020-06-15",
          lastPerformed: "2023-11-20",
          nextDue: "2024-02-20",
          frequency: "Quarterly",
          status: "due-soon",
          priority: "high",
          tasks: [
            "Inspect cooling system",
            "Check insulation resistance",
            "Verify load balance",
            "Replace oil filters",
            "Test alarm systems"
          ],
          assignedTo: "John Smith",
          estimatedHours: 8
        },
        {
          id: 2,
          taskId: "PM-002",
          equipment: "EQ-2002",
          equipmentDesc: "Circuit Breaker Y",
          location: "LOC-10",
          locationDesc: "Substation Alpha",
          department: "Operations",
          installedOn: "2019-02-12",
          lastPerformed: "2023-12-01",
          nextDue: "2024-03-01",
          frequency: "Quarterly",
          status: "upcoming",
          priority: "medium",
          tasks: [
            "Check tripping logs",
            "Tighten terminal connections",
            "Lubricate mechanism",
            "Test relay functionality",
            "Inspect arc chamber"
          ],
          assignedTo: "Sarah Johnson",
          estimatedHours: 6
        },
        {
          id: 3,
          taskId: "PM-003",
          equipment: "EQ-2003",
          equipmentDesc: "Generator Z",
          location: "LOC-78",
          locationDesc: "Backup Power Plant",
          department: "Power",
          installedOn: "2021-09-01",
          lastPerformed: "2023-10-15",
          nextDue: "2024-01-15",
          frequency: "Monthly",
          status: "overdue",
          priority: "high",
          tasks: [
            "Check vibration levels",
            "Monitor operating temperature",
            "Test load response",
            "Inspect exhaust system",
            "Replace air filters"
          ],
          assignedTo: "Mike Chen",
          estimatedHours: 4
        },
        {
          id: 4,
          taskId: "PM-004",
          equipment: "EQ-2004",
          equipmentDesc: "Switchgear Assembly",
          location: "LOC-32",
          locationDesc: "Control Room B",
          department: "Maintenance",
          installedOn: "2022-03-10",
          lastPerformed: "2023-12-10",
          nextDue: "2024-06-10",
          frequency: "Semi-Annual",
          status: "completed",
          priority: "low",
          tasks: [
            "Visual inspection",
            "Thermal imaging",
            "Tighten busbar connections",
            "Test protection relays",
            "Clean interior components"
          ],
          assignedTo: "Emily Davis",
          estimatedHours: 12
        },
        {
          id: 5,
          taskId: "PM-005",
          equipment: "EQ-2005",
          equipmentDesc: "Voltage Regulator",
          location: "LOC-55",
          locationDesc: "Distribution Center",
          department: "Operations",
          installedOn: "2020-11-30",
          lastPerformed: "2023-11-25",
          nextDue: "2023-12-25",
          frequency: "Monthly",
          status: "overdue",
          priority: "medium",
          tasks: [
            "Calibrate voltage output",
            "Check tap changer operation",
            "Inspect cooling fans",
            "Test control circuitry",
            "Record performance data"
          ],
          assignedTo: "Robert Wilson",
          estimatedHours: 5
        }
      ]);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredTasks = tasks.filter(
    (t) =>
      (t.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.equipmentDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.taskId.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (statusFilter === "all" || t.status === statusFilter) &&
      (departmentFilter === "all" || t.department === departmentFilter) &&
      (frequencyFilter === "all" || t.frequency === frequencyFilter)
  );

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: "bg-green-100 text-green-800",
      "due-soon": "bg-amber-100 text-amber-800",
      upcoming: "bg-blue-100 text-blue-800",
      overdue: "bg-red-100 text-red-800"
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

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "due-soon":
        return <Clock className="w-4 h-4 text-amber-500" />;
      case "upcoming":
        return <Clock className="w-4 h-4 text-blue-500" />;
      case "overdue":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-500" />;
    }
  };

  const handleExport = () => {
    alert("Exporting PM tasks data...");
  };

  const handleCreateTask = () => {
    alert("Navigate to create PM task form");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PM Tasks</h1>
              {/* <p className="text-gray-600 mt-1">Manage and track scheduled maintenance activities</p> */}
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
                onClick={handleCreateTask}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                New Task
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
                  placeholder="Search PM tasks..."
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
                    <option value="completed">Completed</option>
                    <option value="due-soon">Due Soon</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="overdue">Overdue</option>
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
                  <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                  <select
                    value={frequencyFilter}
                    onChange={(e) => setFrequencyFilter(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="all">All Frequencies</option>
                    <option value="Monthly">Monthly</option>
                    <option value="Quarterly">Quarterly</option>
                    <option value="Semi-Annual">Semi-Annual</option>
                    <option value="Annual">Annual</option>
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
                <p className="text-sm font-medium text-gray-600">Total Tasks</p>
                <h3 className="text-2xl font-bold text-gray-900">{tasks.length}</h3>
              </div>
              <div className="p-2 rounded-full bg-blue-100 text-blue-600">
                <ClipboardList className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Overdue</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {tasks.filter(t => t.status === "overdue").length}
                </h3>
              </div>
              <div className="p-2 rounded-full bg-red-100 text-red-600">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Due Soon</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {tasks.filter(t => t.status === "due-soon").length}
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
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <h3 className="text-2xl font-bold text-gray-900">
                  {tasks.filter(t => t.status === "completed").length}
                </h3>
              </div>
              <div className="p-2 rounded-full bg-green-100 text-green-600">
                <CheckCircle className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 mb-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                Loading PM tasks
              </h3>
              <p className="text-gray-500">
                Please wait while we fetch the data
              </p>
            </div>
          ) : filteredTasks.length === 0 ? (
            <div className="p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 mb-4">
                <Search className="w-6 h-6 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">
                No tasks found
              </h3>
              <p className="text-gray-500">
                {searchTerm || statusFilter !== "all" || departmentFilter !== "all" || frequencyFilter !== "all"
                  ? "Try adjusting your search or filters"
                  : "No preventive maintenance tasks scheduled"}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Task ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Equipment
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tasks
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Frequency
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Due Date
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Priority
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Assigned To
                    </th>
                    {/* <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th> */}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="text-sm font-medium text-blue-600">
                          {task.taskId}
                        </div>
                        <div className="text-xs text-gray-500">
                          {task.department}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {task.equipment}
                          </div>
                          <div className="text-xs text-gray-500">
                            {task.equipmentDesc}
                          </div>
                          <div className="text-xs text-gray-400">
                            {task.location}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="space-y-1">
                          {task.tasks.slice(0, 3).map((taskItem, index) => (
                            <div key={index} className="text-sm text-gray-700">
                              • {taskItem}
                            </div>
                          ))}
                          {task.tasks.length > 3 && (
                            <div className="text-xs text-blue-600">
                              +{task.tasks.length - 3} more tasks
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-sm text-gray-900">
                          {task.frequency}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">
                          {formatDate(task.nextDue)}
                        </div>
                        <div className={`text-xs ${isOverdue(task.nextDue) ? 'text-red-600' : 'text-gray-500'}`}>
                          {isOverdue(task.nextDue) ? 'Overdue' : 'Due'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(task.status)}
                          <span className={getStatusBadge(task.status)}>
                            {task.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={getPriorityBadge(task.priority)}>
                          {task.priority}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="text-sm text-gray-900">
                          {task.assignedTo}
                        </div>
                        <div className="text-xs text-gray-500">
                          {task.estimatedHours}h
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
                            <Play className="w-4 h-4 text-green-600" />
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
        {filteredTasks.length > 0 && (
          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to{' '}
              <span className="font-medium">{filteredTasks.length}</span> of{' '}
              <span className="font-medium">{filteredTasks.length}</span> results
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

export default PMTasksTable;