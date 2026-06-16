const express=require("express")
const fs=require('fs')
const app=express()
app.use(express.json())
function getstudents()
{
    const data=fs.readFileSync("./studentslist.json","UTF8");
    return JSON.parse(data);
}
function savestudent(studentslist)
{
   fs.writeFileSync("./studentslist.json",JSON.stringify(studentslist));
} 
app.get("/studentslist",(req,res)=>
{
    res.json(getstudents());
});
app.get("/studentslist/:id",(req,res)=>
{
    const student=getstudents().find(s=>s.id==req.params.id);
    if(!student)
    {
          return res.status(404).json({
            message:"Student not found"
        });
    }

    res.json(student);
})
app.post("/studentslist",(req,res)=>
{
    const students=getstudents();
    const newstu=
    {
        "id":students.length>0?students[students.length-1].id+1:1,...req.body};
      students.push(newstu);

    savestudent(students);

    res.status(201).json(newstu);
    });
app.put("/studentslist/:id",(req,res)=>
{
    const id=req.params.id;
   const studentslist=getstudents()
    const index=studentslist.findIndex(s=>s.id==id)
    studentslist[index]={...studentslist[index],...req.body}
    savestudent(studentslist)
    res.json(studentslist[index])
})
app.delete("/studentslist/:id",(req,res)=>
{
    const id=req.params.id;
 let student=getstudents()
    
     student=student.filter(s=>s.id!=id)
     savestudent(student)
    res.json(getstudents())
})
    app.listen(6000,()=>
{
    console.log("server running");
})