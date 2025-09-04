const express = require('express');
const app = express();
const cors = require('cors')
//const {invalidCredentials} = require('./middleware/errorhandler');
const {data} = require('./db/data')
const port = process.env.PORT || 5000;

//this is importsnt in order routes using postman tool
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(cors());

app.post("/",(req,res,next)=>{
  let correctUsername="erawarsadmin@gmail.com"
  let correctPassword="erawars#1234"
  const {  username, userpassword}= req.body;
  console.log("inside indexjs",username);
  if( username === correctUsername && userpassword === correctPassword){
      res.status(200).send({ message: 'Login successful' });
        //res.status(200).sendFile(join(__dirname, "public/index.html"));
  }else{
      res.status(401).json("please Enter correct username and password");
  }
})
app.get("/data",(req,res)=>{
   const plysdata = data.map((individualplayerdata)=>{
    const {id, userName, email, gamesPlayed, matcheswon, matcheslost, joinedDate, joinedTime, currentStatus, leavingTime, matchID, roomcode, host, reason, hostresult, matchresult}=individualplayerdata;
    return {id, userName, email, gamesPlayed, matcheswon, matcheslost, joinedDate, joinedTime, currentStatus,leavingTime, matchID, roomcode, host, reason, hostresult , matchresult  }
   });
   res.json(plysdata)
})


app.listen(port, (req, res) => {
  console.log("server listening at port 5000");
});
