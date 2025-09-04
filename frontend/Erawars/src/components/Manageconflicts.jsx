import React from 'react'
import { useState, useEffect } from 'react';
import { Table, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
function Manageconflicts() {
  const [data, setData] = useState([]);
  useEffect(() => {
    try {
      axios.get('http://localhost:5000/data')
        .then(res => {
          setData(res.data)
        })
    } catch (error) {
      console.log("something went wrong", error)
    }
  }, [])
  console.log(data)
  return (
    <div>
      <h1 id="admnlghdng">Manage conflicts</h1>
      <div>
        <input type="text" name='searchbar' id="srchbr" placeholder='Search with username' />
        <button id="srchbrbtnp">Find</button>
      </div>
      <div style={{overflow:'auto'}}>
        <Container fluid>
          <Row className='justify-content-center'>
            <Col xs={12} md={10} lg={8}>
              <Table striped border hover responsive>
              {/* <div class="managcnfcthd">*/}
  
                <thead>
                  <tr>
                    <th>UserName</th>
                    <th>User Email address</th>
                    <th>No of Matches Played</th>
                    <th>Match ID</th>
                    <th>Room code</th>
                    <th>Host</th>
                    <th>Host Result</th>
                    <th>Match Result</th>
                    <th>Joined Date</th>
                    <th>Joined Time</th>
                    <th>Current status</th>
                  </tr>
                </thead>
               {/* </div> */} 
                {/*<div class="managcnfltbdy">*/}
                <tbody>
                  {data.length > 0 ? (
                    data.map((user, index) => (
                      <tr key={index}>
                        <td>{user.userName}</td>
                        <td>{user.email}</td>
                        <td>{user.gamesPlayed}</td>
                        <td>{user.matchID}</td>
                        <td id="mangrrncd">{user.roomcode}</td>
                        <td id="hstmangr">{user.host}</td>
                        <td>{user.hostresult}</td>
                        <td>{user.matchresult}</td>
                        <td>{user.joinedDate}</td>
                        <td>{user.joinedTime}</td>
                        <td>{user.currentStatus}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className='text-center'>
                        No data available
                      </td>
                    </tr>
                  )}

                </tbody>
                {/*</div>*/}
              
              </Table>
              </Col>
          </Row>
        </Container>
      </div>     
    </div>
  )
}

export default Manageconflicts
