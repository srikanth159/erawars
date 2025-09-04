const asyncWrapper = require('./async')

 const invalidCredentials = asyncWrapper(async (req, res) => {
       const msg = "please Enter correct username and password";
       res.status(401).json({ msg })
       console.log(msg)
       //console.log(msg)
     }); 
module.exports = {invalidCredentials};      