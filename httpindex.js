const http=require('http');
const port=3000;
const server=http.createServer(function listner(request,response)
{
    console.log(request);
    if(request.url == '/home' && request.method === "GET")
    {
        response.write("recieved request from home");
        response.end();
    }
    else
    {
    const obj=
    {
        name:"Prathik",
        age:18
    };
    response.writeHead(200,{"content-type":"application/json"});
    response.end(JSON.stringify(obj));
    console.log("recieved request");
    }
});
server.listen(port,function exec()
{
    console.log(`server is listinig to port number ${port}`);

});