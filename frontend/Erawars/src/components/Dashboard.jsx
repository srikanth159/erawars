import React from 'react';

function Dashboard() {
    return(
        <div className='dashboardbg'>
            <h1 id="txt">Welcome to the Dashboard</h1>
            <div id="scoreboard">
                <p>PlayerName :</p>
                <p>PlayerScore :</p>
                <p>Player joining time</p>
                <p>Player leaving time</p>
                <p>No of minutes played</p>
            </div>
            <div className="rcrdsplyrs">
                <div><p>Players no of games played:200 </p></div>
                <div><p>No of matches won:180</p></div>
                <div><p>No of Matches Lost20:</p></div>
            </div>
        
        </div>

    ); 
}

export default Dashboard;