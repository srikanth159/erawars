import React from 'react';

function AdminLogs() {
    return (
    <div>
        <h1 id="admnlghdng">Admin Logs View</h1>
        <p id="admnlghdng">Activity logs on Admin panel</p>
        <table class="pending-results-table">
            <thead>
                <tr>
                    <td>Date</td>
                    <td>Time</td>
                    <td>Email Address</td>
                    <td>Device</td>
                </tr>
            </thead>
            <tbody>
                <td>04-04-2025</td>
                <td>10:00:25</td>
                <td>erawarsadmin@gmail.com</td>
                <td>Macos</td>
            </tbody>
        </table>
    </div>
    );
}

export default AdminLogs;