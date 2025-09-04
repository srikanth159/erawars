import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Dashboard from '../components/Dashboard';
import AdminLogs from './Adminlogs';
import Manageusers from './Manageusers';
import Userswithdrawns from './Userswithdrawns';
import PendingResults from './PendingResults';
import CancelRequests from './CancelRequests';
import Manageconflicts from './Manageconflicts';
import Notifications from './Notifications';
import '../App.css'
function Admin() {
  const navigate = useNavigate();
  const [selectedPage, setSelectedPage] = useState('dashboard');

  const handleLogout = () => {
    navigate('/');
  };

  const handleNavigation = (page) => {
    setSelectedPage(page); // Set the selected page to render
  };

  const renderContent = () => {
    switch (selectedPage) {
      case 'dashboard':
        return <div><Dashboard/></div>;
      case 'adminlogs':
        return <div><AdminLogs/></div>;
      case 'manageusers':
        return <div><Manageusers/></div>;
      case 'userwithdrawns':
        return <div><Userswithdrawns/></div>;
      case 'pendingResults':
        return <div><PendingResults/></div>;
      case 'cancelrequests':
        return <div><CancelRequests/></div>;
      case 'manageconflicts':
        return <div><Manageconflicts/></div>;
      case 'notifications':
        return <div><Notifications/></div>;
      default:
        return <div>Select a page</div>;
    }
  };

  return (
    <div style={{ display: 'flex' }}>
      <div className="navbar">
        <div className="sidebar">
          <ul>
            <li onClick={() => handleNavigation('dashboard')}>Dashboard</li>
            <li onClick={() => handleNavigation('adminlogs')}>Admin logs</li>
            <li onClick={() => handleNavigation('manageusers')}>Manage Users</li>
            <li onClick={() => handleNavigation('userwithdrawns')}>User Withdrawns</li>
            <li onClick={() => handleNavigation('pendingResults')}>Pending Requests</li>
            <li onClick={() => handleNavigation('cancelrequests')}>Cancel Request</li>
            <li onClick={() => handleNavigation('manageconflicts')}>Manage Conflicts</li>
            <li onClick={() => handleNavigation('notifications')}>Notifications</li>
            <li>
              <buttton onClick={handleLogout}>Logout</buttton>
            </li>
          </ul>
        </div>
      </div>
      <div className="content">
        {renderContent()} {/* Render the selected content */}
      </div>
    </div>
  );
}

export default Admin;
