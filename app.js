const  express=require('express')
const app=express()

app.get('/',(req,res)=>{
    res.json({
        message:"I am a sabina"
    })
})
  app.get('/about',(req,res)=>{
    res.json({
        message:"I am a software engineer"
    })
})
app.listen(3000,()=>{
    console.log("Nodejs project has started");
})