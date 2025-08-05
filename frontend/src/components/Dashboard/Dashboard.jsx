import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  LogOut,
  Filter,
} from "lucide-react";
import "./Dashboard.css";
import Header from "../Header/Header";

// Define the structure of a petition
const Dashboard = () => {
  // State to store petitions and loading status
  const [petitions, setPetitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [reject_temp, setReject_temp] = useState(false);
  const [selectedPetitionId, setSelectedPetitionId] = useState(null);
  const [actionType, setActionType] = useState(""); // "approved" or "rejected"

  const location = useLocation();
  console.log(location.state);
  const officer_id = location.state.user.officer_id;
  console.log(officer_id);

  const fetchData = async () => {
    try {
      // if(officer_id){

      const response = await axios.post(
        "http://localhost:5000/backend/dashboard",
        { officer_id: officer_id }
      );
      setPetitions(response.data); // whatever the backend sends
      // }
    } catch (err) {
      console.error("❌ Error fetching data:", err);
      // setError('Failed to fetch user data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleApprove = (petition_id, app_rej,reason) => {
    // setShowAlert(true);

    try {
      console.log("app-rej func");
        const response = axios.post("http://localhost:5000/backend/app_rej", {
          petition_id: petition_id,
          app_rej: app_rej,
          reason: reason,
        });
        console.log(response);
        fetchData();
        if (response) {
          console.log("fetching new data");
          fetchData();
        }
      closeAlert();
      
    } catch (err) {}
  };

  // Update filter when button is clicked
  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  // Update search text when typing
  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  // Choose the right icon for each status
  const getStatusIcon = (status) => {
    if (status === "pending") return <Clock className="status-icon pending" />;
    if (status === "approved")
      return <CheckCircle className="status-icon approved" />;
    if (status === "rejected")
      return <XCircle className="status-icon rejected" />;
    return <AlertCircle className="status-icon" />;
  };

  // Set the right class for status badges
  const getStatusClass = (status) => {
    if (status === "pending") return "status-badge pending";
    if (status === "approved") return "status-badge approved";
    if (status === "rejected") return "status-badge rejected";
    return "status-badge";
  };

  const handleActionClick = (petition_id, action) => {
    setSelectedPetitionId(petition_id);
    console.log("handlingAction:",petition_id);
    setActionType(action);
    if (action === "rejected") {
      console.log('rej');
      setShowAlert(true); // show input for reason
    } else {
      console.log('app');
      handleApprove(petition_id, action,"");
    }
  };

  // Filter petitions based on status and search
  const filteredPetitions = petitions.filter((petition) => {
    // Check filter
    if (filter !== "all" && petition.status !== filter) {
      return false;
    }

    // Check search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        petition.id.toLowerCase().includes(query) ||
        petition.petitioner.toLowerCase().includes(query) ||
        petition.type.toLowerCase().includes(query)
      );
    }

    return true;
  });

  const closeAlert = () => {
    setReject_temp(false);
    setShowAlert(false);
    setInputValue(""); // optional: reset input
  };

  return (
    <>
      <Header />
      <div className="dashboard-page">
        {/* Navigation Bar */}
        <nav className="dashboard-nav">
          <div className="dashboard-nav-container">
            <div className="dashboard-nav-content">
              <div className="dashboard-logo">
                <FileText className="dashboard-logo-icon" />
                <span className="dashboard-logo-text">Petition Management</span>
              </div>
              <div className="dashboard-user">
                <span className="dashboard-user-id">
                  Officer ID: {officer_id}
                </span>
                <button className="dashboard-logout-button">
                  <LogOut className="dashboard-logout-icon" />
                </button>
              </div>
            </div>
          </div>
        </nav>

        <div className="dashboard-content">
          {/* Statistics Section */}
          <div className="dashboard-stats">
            <div className="dashboard-stat-card">
              <div className="dashboard-stat-content">
                <div className="dashboard-stat-icon-container">
                  <FileText className="dashboard-stat-icon" />
                </div>
                <div className="dashboard-stat-info">
                  <div className="dashboard-stat-label">Total Petitions</div>
                  <div className="dashboard-stat-value">
                    {loading ? "..." : petitions.length}
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-content">
                <div className="dashboard-stat-icon-container yellow">
                  <Clock className="dashboard-stat-icon" />
                </div>
                <div className="dashboard-stat-info">
                  <div className="dashboard-stat-label">Pending</div>
                  <div className="dashboard-stat-value">
                    {loading
                      ? "..."
                      : petitions.filter((p) => p.status === "pending").length}
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-content">
                <div className="dashboard-stat-icon-container green">
                  <CheckCircle className="dashboard-stat-icon" />
                </div>
                <div className="dashboard-stat-info">
                  <div className="dashboard-stat-label">Approved</div>
                  <div className="dashboard-stat-value">
                    {loading
                      ? "..."
                      : petitions.filter((p) => p.status === "approved").length}
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-stat-card">
              <div className="dashboard-stat-content">
                <div className="dashboard-stat-icon-container red">
                  <XCircle className="dashboard-stat-icon" />
                </div>
                <div className="dashboard-stat-info">
                  <div className="dashboard-stat-label">Rejected</div>
                  <div className="dashboard-stat-value">
                    {loading
                      ? "..."
                      : petitions.filter((p) => p.status === "rejected").length}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Petition Table */}
          <div className="dashboard-table-container">
            <div className="dashboard-table-card">
              <div className="dashboard-table-header">
                <div className="dashboard-table-title-container">
                  <h3 className="dashboard-table-title">Petitions</h3>
                  <div className="dashboard-table-actions">
                    {/* Search Box */}
                    <div className="dashboard-search-container">
                      <div className="dashboard-search-icon-container">
                        <Search className="dashboard-search-icon" />
                      </div>
                      <input
                        type="text"
                        className="dashboard-search-input"
                        placeholder="Search petitions..."
                        value={searchQuery}
                        onChange={handleSearch}
                      />
                    </div>

                    {/* Filter Buttons */}
                    <div className="dashboard-filter-container">
                      <Filter className="dashboard-filter-icon" />
                      <span className="dashboard-filter-label">Filter:</span>
                      <div className="dashboard-filter-buttons">
                        <button
                          onClick={() => handleFilterChange("all")}
                          className={`dashboard-filter-button ${
                            filter === "all" ? "active" : ""
                          }`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => handleFilterChange("pending")}
                          className={`dashboard-filter-button ${
                            filter === "pending" ? "active pending" : ""
                          }`}
                        >
                          Pending
                        </button>
                        <button
                          onClick={() => handleFilterChange("approved")}
                          className={`dashboard-filter-button ${
                            filter === "approved" ? "active approved" : ""
                          }`}
                        >
                          Approved
                        </button>
                        <button
                          onClick={() => handleFilterChange("rejected")}
                          className={`dashboard-filter-button ${
                            filter === "rejected" ? "active rejected" : ""
                          }`}
                        >
                          Rejected
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {showAlert && (
                <div style={overlayStyle}>
                  <div style={alertBoxStyle}>
                    <p>Enter the Reason for Rejecting:</p>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      style={{ width: "100%", marginBottom: "10px" }}
                    />
                    <div style={{ textAlign: "right" }}>
                      <button
                        onClick={() => {
                          setShowAlert(false);
                          handleApprove(selectedPetitionId, actionType, inputValue);
                        }}
                      >
                        Submit
                      </button>
                      {""}

                      {/* <button onClick={setReject_temp(true)}>Submit</button>{" "} */}
                      <button onClick={closeAlert}>Cancel</button>
                    </div>
                  </div>
                </div>
              )}

              {/* Loading, Empty, or Table Display */}
              {loading ? (
                <div className="dashboard-loading">
                  <div className="dashboard-spinner"></div>
                  <p className="dashboard-loading-text">Loading petitions...</p>
                </div>
              ) : filteredPetitions.length === 0 ? (
                <div className="dashboard-empty">
                  <FileText className="dashboard-empty-icon" />
                  <h3 className="dashboard-empty-title">No petitions found</h3>
                  <p className="dashboard-empty-text">
                    {searchQuery
                      ? "Try adjusting your search or filter."
                      : "No petitions match the filter."}
                  </p>
                </div>
              ) : (
                <div className="dashboard-table-responsive">
                  <table className="dashboard-table">
                    <thead className="dashboard-table-head">
                      <tr>
                        <th className="dashboard-table-header-cell">
                          Petition ID
                        </th>
                        <th className="dashboard-table-header-cell">
                          Petitioner
                        </th>
                        <th className="dashboard-table-header-cell">Type</th>
                        <th className="dashboard-table-header-cell">Status</th>
                        <th className="dashboard-table-header-cell">Date</th>
                        <th className="dashboard-table-header-cell actions">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="dashboard-table-body">
                      {filteredPetitions.map((petition) => (
                        <tr key={petition.id} className="dashboard-table-row">
                          <td className="dashboard-table-cell id">
                            {petition.id}
                          </td>
                          <td className="dashboard-table-cell">
                            {petition.petitioner}
                          </td>
                          <td className="dashboard-table-cell type">
                            {petition.type}
                          </td>
                          <td className="dashboard-table-cell">
                            <div className="dashboard-status">
                              {getStatusIcon(petition.status)}
                              <span className={getStatusClass(petition.status)}>
                                {petition.status.charAt(0).toUpperCase() +
                                  petition.status.slice(1)}
                              </span>
                            </div>
                          </td>
                          <td className="dashboard-table-cell date">
                            {petition.date}
                          </td>
                          <td className="dashboard-table-cell actions">
                            <button
                              className="dashboard-action-button view"
                              onClick={() =>
                                window.open(
                                  `http://localhost:5000/uploads/${petition.id}.txt`,
                                  "_blank"
                                )
                              }
                            >
                              View
                            </button>
                            {petition.status === "pending" && (
                              <>
                                <button
                                  className="dashboard-action-button approve"
                                  onClick={() =>
                                    handleActionClick(petition.id, "approved")
                                  }
                                >
                                  Approve
                                </button>
                                <button
                                  className="dashboard-action-button reject"
                                  onClick={() =>
                                    handleActionClick(petition.id, "rejected")
                                  }
                                >
                                  Reject
                                </button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 999,
};

const alertBoxStyle = {
  backgroundColor: "#fff",
  padding: "20px",
  borderRadius: "8px",
  width: "300px",
  boxShadow: "0 0 10px rgba(0,0,0,0.3)",
};

export default Dashboard;
