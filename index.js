const express=require('express');
const app=express();
const Port=3000;
app.get('/home',(request,response)=>
{
    response.send("hi there ,welcome to get");
});
app.post('/home',(request,response)=>
{
    response.json({
        message:"ok"
    })
});
app.listen(Port,() =>
{
    console.log(`example app listening on port ${Port}`);
});