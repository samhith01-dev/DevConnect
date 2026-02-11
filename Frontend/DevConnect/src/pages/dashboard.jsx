import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        <h1>Dashboard</h1>
        <p className="subtitle">Welcome to DevConnect 🚀</p>

        <div className="card-grid">
          <div className="card">
            <h3>My Profile</h3>
            <p>Manage your personal information</p>
          </div>

          <div className="card">
            <h3>My Projects</h3>
            <p>Add and manage projects</p>
          </div>

          <div className="card">
            <h3>Explore</h3>
            <p>Discover other developers</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
