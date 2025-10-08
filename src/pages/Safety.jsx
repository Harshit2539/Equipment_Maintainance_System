import React, { useState, useEffect, useMemo } from "react";
import Layout from "../components/Layout";

// Component for loading state
const LoadingState = () => (
  <div className="p-12 text-center">
    <div className="inline-flex items-center justify-center">
      <div className="w-16 h-16 border-t-4 border-b-4 border-blue-500 rounded-full animate-spin"></div>
    </div>
    <h3 className="mt-4 text-lg font-medium text-gray-900">Loading Safety Data</h3>
    <p className="mt-1 text-gray-500">Please wait while we fetch the safety precautions</p>
  </div>
);

// Component for empty state
const EmptyState = () => (
  <div className="p-12 text-center">
    <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
    <h3 className="mt-4 text-lg font-medium text-gray-900">No records found</h3>
    <p className="mt-1 text-gray-500">There are no safety precautions to display</p>
  </div>
);

// Component for error state
const ErrorState = ({ error, onRetry }) => (
  <div className="p-12 text-center">
    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
      <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-1">Failed to load data</h3>
    <p className="text-gray-500 mb-4">{error}</p>
    <button
      onClick={onRetry}
      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
    >
      Try Again
    </button>
  </div>
);

// Safety badge component
const SafetyBadge = ({ text, index }) => {
  const colors = [
    "bg-blue-100 text-blue-800",
    "bg-green-100 text-green-800",
    "bg-yellow-100 text-yellow-800",
    "bg-red-100 text-red-800",
    "bg-purple-100 text-purple-800"
  ];
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[index]}`}>
      {text}
    </span>
  );
};

// Expandable row component
const ExpandableRow = ({ record, index, isExpanded, onToggle }) => {
  return (
    <>
      <tr 
        className={`border-b border-gray-200 hover:bg-gray-50 transition-colors cursor-pointer ${isExpanded ? 'bg-blue-50' : ''}`}
        onClick={onToggle}
      >
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          {index + 1}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
          {record.equipment}
        </td>
        <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
          {record.equipmentDesc}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {record.location}
        </td>
        <td className="px-6 py-4 whitespace-nowrap">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {record.department}
          </span>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          {new Date(record.installedOn).toLocaleDateString()}
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          <svg 
            className={`h-5 w-5 text-gray-500 transform transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
            viewBox="0 0 20 20" 
            fill="currentColor"
          >
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </td>
      </tr>
      {isExpanded && (
        <tr className="bg-blue-50 border-b border-gray-200">
          <td colSpan="7" className="px-6 py-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Location Details</h4>
                <p className="text-sm text-gray-600">{record.locationDesc}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">Safety Precautions</h4>
                <div className="flex flex-wrap gap-2">
                  {record.safety1 && <SafetyBadge text={record.safety1} index={0} />}
                  {record.safety2 && <SafetyBadge text={record.safety2} index={1} />}
                  {record.safety3 && <SafetyBadge text={record.safety3} index={2} />}
                  {record.safety4 && <SafetyBadge text={record.safety4} index={3} />}
                  {record.safety5 && <SafetyBadge text={record.safety5} index={4} />}
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
};

// Main component
const SafetyPrecautions = () => {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [filterDepartment, setFilterDepartment] = useState("all");

  // Simulate API fetch with error handling
  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // In a real application, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simulate random errors for demonstration
      if (Math.random() < 0.2) {
        throw new Error("Network error: Failed to fetch safety data");
      }
      
      setRecords([
        {
          id: 1,
          equipment: "EQ-9001",
          equipmentDesc: "Power Transformer 11kV/415V, 1000kVA capacity with oil cooling system",
          location: "LOC-501",
          locationDesc: "Substation Alpha - Main power distribution hub for North Wing",
          department: "Electrical",
          installedOn: "2021-03-10",
          safety1: "Wear insulated gloves",
          safety2: "Check oil level",
          safety3: "Lockout before work",
          safety4: "Ground connection mandatory",
          safety5: "Fire extinguisher nearby",
        },
        {
          id: 2,
          equipment: "EQ-9002",
          equipmentDesc: "HV Circuit Breaker, SF6 type, 33kV rating with remote control",
          location: "LOC-305",
          locationDesc: "Switchyard Beta - Primary switching for manufacturing line",
          department: "Maintenance",
          installedOn: "2020-11-25",
          safety1: "De-energize before service",
          safety2: "Check gas pressure",
          safety3: "Helmet and PPE required",
          safety4: "Two-man rule",
          safety5: "Warning signage",
        },
        {
          id: 3,
          equipment: "EQ-9003",
          equipmentDesc: "Main Distribution Panel, 800A capacity with 24 circuits",
          location: "LOC-120",
          locationDesc: "Control Room Gamma - Central control for facility operations",
          department: "Operations",
          installedOn: "2019-08-19",
          safety1: "Verify zero voltage",
          safety2: "Use insulated tools",
          safety3: "No liquids nearby",
          safety4: "Report panel damage",
          safety5: "Emergency exit clear",
        },
        {
          id: 4,
          equipment: "EQ-9004",
          equipmentDesc: "Emergency Generator, 500kVA diesel with automatic transfer switch",
          location: "LOC-210",
          locationDesc: "Generator Room Delta - Backup power source for critical systems",
          department: "Electrical",
          installedOn: "2022-01-15",
          safety1: "Ventilation required",
          safety2: "Fuel safety protocols",
          safety3: "Monthly test run",
          safety4: "Exhaust clearance",
          safety5: "No smoking signs",
        },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter records based on search term and department
  const filteredRecords = useMemo(() => {
    return records.filter(record => {
      const matchesSearch = 
        record.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.equipmentDesc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        record.locationDesc.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesDepartment = filterDepartment === "all" || record.department === filterDepartment;
      
      return matchesSearch && matchesDepartment;
    });
  }, [records, searchTerm, filterDepartment]);

  // Toggle row expansion
  const toggleRow = (id) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedRows(newExpanded);
  };

  // Get unique departments for filter
  const departments = useMemo(() => {
    const depts = new Set(records.map(record => record.department));
    return ["all", ...Array.from(depts)];
  }, [records]);

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Safety Precautions</h1>
            {/* <p className="text-gray-500 mt-1 text-sm">
              Equipment details with safety instructions and protocols
            </p> */}
          </div>
          <div className="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              </div>
              <input
                type="text"
                className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-30 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 "
                placeholder="Search equipment..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white sm:text-sm"
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
            >
              {departments.map(dept => (
                <option key={dept} value={dept}>
                  {dept === "all" ? "All Departments" : dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-white flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-800">Safety Records</h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {filteredRecords.length} records
            </span>
          </div>
          
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState error={error} onRetry={fetchData} />
          ) : filteredRecords.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      #
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Equipment
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Location
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Installed On
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Details
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredRecords.map((record, index) => (
                    <ExpandableRow 
                      key={record.id} 
                      record={record} 
                      index={index}
                      isExpanded={expandedRows.has(record.id)}
                      onToggle={() => toggleRow(record.id)}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default SafetyPrecautions;