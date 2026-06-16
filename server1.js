const express=require("express")
const app=express()
app.use(express.json())
let student=[{id:1,name:"srilatha",rollno:12}];
app.get('/students',(req,res)=>
{
    res.send("hello world")
})
app.get("/student/:id",(req,res)=>
{
    const id=req.params.id;
    const stud=student.find(s=>s.id==id)
    if(!stud)
    {
        res.status(404).json({"message":"stud"})
    }
        res.json(stud)
})
app.get("/student",(req,res)=>
{
    res.json(student)
}
)
app.post("/student",(req,res)=>
{
    let students=req.body;
    student.push(students)
    res.send("added successfully")
})
app.put("/student/:id",(req,res)=>
{
    const id=req.params.id;
    const st=req.body
    const index=student.findIndex(s=>s.id==id)
    student[index]={...student[index],...st}
    res.json(student[index])
})
app.delete("/student/:id",(req,res)=>
{
    const id=req.params.id;
    
     student=student.filter(s=>s.id!=id)
    res.json(student)
})


app.listen(5000,()=>
{
    console.log("server running");
})
