const mongoose = require('mongoose');

const playersSchema = new mongoose.Schema({
   id:{
    type:number
   },
   userName:{
    type:String,
    require:true,
    trim:true,
    maxLength:[15,'it should not be more than 25 characters']
   },
   email:{
    type:String,
    require:true,
    trim:true,
    maxlength:[25,"it should not be more than 25 characters"]
   },
   gamesPlayed:{
    type:number,
    require:true,
   },
   matcheslost:{
    type:String,
    require:true,
   },
   joinedDate:{
    type:String,
    require:true
   },
   joinedTime:{
    type:String,
    require:true,
    trim:true,
    maxlength:[11,"should not be more than 11 characters"]
   },
   currentStatus:{
    type:String,
    require:true,
    trim:true,
    maxLength:[10,"should not be more than 10 characters"]
   }


})
module.export=mongoose.model("PlayersData",playersSchema);