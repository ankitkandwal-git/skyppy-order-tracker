import express from 'express';
import cors from 'cors';
const PORT = process.env.PORT || 5000;
const app  = express();
const initialzieServerAndDB = async() =>{
    try{
        app.listen(PORT,()=>{
            console.log(`Server running ${PORT}`);
        })
    }
    catch(err){
        console.log(err.message)
    }
}
initialzieServerAndDB();