import Admin from './components/Admin'
import { useState } from 'react'
import { data, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './App.css'


function App() {
  const [username, setUsername] = useState('');
  const [userpassword, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();
  const handleonSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/', {
        username,
        userpassword
      })
      if (response.status === 200) {
        navigate('/admin')
      }
    } catch (error) {
      if (error.respose) {
        console.log("inside route ", data.msg)
        setErrorMessage(error.data.msg)

      } else {
        setErrorMessage('Please Enter correct username or password');
      }
    }

  }
  <Admin />
  return (
    <>
      <form method="post" action="/">
        <div id="container">
          <input type="text" name="username" id="usrvnme" placeholder="Email or Phone number" value={username} onChange={(e) => setUsername(e.target.value)} />

          <input type="password" name="userpassword" id="usrpwd" placeholder="Password" value={userpassword} onChange={(e) => setPassword(e.target.value)} />
          <button id  ="loginbtnp" onClick={handleonSubmit}>Login</button>
        </div >
        {errorMessage && <div className='error-mesaage'>{errorMessage}</div>}
      </form >

    </>

  )
}

export default App
