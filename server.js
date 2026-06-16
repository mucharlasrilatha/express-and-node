
const fs=require('fs')
const http=require('http')
const server=http.createServer((req,res)=>
{
    if(req.url=='/add')
    {
    res.write("cvr")
    res.end()
    }
    if(req.url=='/')
    {
    res.write("hello world")
    res.end()
    }
     if(req.url=='/read' && req.method=="POST")
    { if(req.url=='/students' && req.method=="POST")

    {
        const data={name:"cvr",college:"cvr",dept:"cse"}
        fs.writeFile("student.json",JSON.stringify(data),(err)=>
        {
   console.log(err)
        })
   
    res.end("add successfully")
    }
        fs.readFile("student.json","UTF8",(err,data)=>
        {
   console.log(JSON.parse(data))
        })
   
    res.end("add successfully")
    }
    if(req.url=='/students' && req.method=="POST")

    {
        const data={name:"srilatha",college:"cvr",dept:"cse"}
        fs.writeFile("student.json",JSON.stringify(data),(err)=>
        {
   console.log(err)
        })
   
    res.end("add successfully")
    }
     if(req.url=='/append' && req.method=="POST")

    {
        const data={name:"bhanuja",college:"cvr",dept:"cse"}
        fs.appendFile("student.json",JSON.stringify(data),(err)=>
        {
   console.log(err)
        })
   
    res.end("add successfully")
    }
});
server.listen(4000,()=>
{
    console.log("server running");
})