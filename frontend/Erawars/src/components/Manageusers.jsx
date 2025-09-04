import React, { useEffect, useState } from 'react'
import { Table, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
function Manageusers() {
  const [data,setData] =useState([]);
  useEffect(()=>{
    try{
      axios.get('http://localhost:5000/data')
        .then(res => {
          setData(res.data)
        })
    }catch(error){
      console.log("something went wrong",error)
    }  
  },[])
  console.log(data)
  return (
    <div id= "manageusers">
      <h1 id="admnlghdng">manage users</h1>
      <div>
        <input type="text" name='searchbar'id="srchbr" placeholder='Search with username'/>
        <button id="srchbrbtnp">Find</button>
      </div>
      <Container fluid>
        <Row className='justify-content-center'>
          <Col xs={12} md={10} lg={8}>
            <div style={{ maxHeight: '400px', overflowY: 'hidden', overflowX: 'auto' }}>
              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>UserName</th>
                    <th>User Email address</th>
                    <th>No of Matches Played</th>
                    <th>No of Matches Won</th>
                    <th>No of matches Lost</th>
                    <th>Joined Date</th>
                    <th>Joined Time</th>
                    <th>Current status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length > 0 ? (
                    data.map((user, index) => (
                      <tr key={index}>
                        <td>{user.userName}</td>
                        <td>{user.email}</td>
                        <td>{user.gamesPlayed}</td>
                        <td>{user.matcheswon}</td>
                        <td>{user.matcheslost}</td>
                        <td>{user.joinedDate}</td>
                        <td>{user.joinedTime}</td>
                        <td>{user.currentStatus}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className='text-center'>No data available</td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Container>
       

</div>
      
  
  );
}

export default Manageusers
