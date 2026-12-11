import express from "express"             // getting express packages in this file
const app = express()                       // variable to store express.js
const port = 3000                  // port number  : on which port server is nrunning
app.use(express.json());       // error catched





// array of object acting as database

let students = [
    {
        id: 1,
        name: "Ali",
        age: 20,
        course: "JavaScript"
    },
    {
        id: 2,
        name: "Sara",
        age: 22,
        course: "React"
    },
    {
        id: 3,
        name: "Ahmed",
        age: 21,
        course: "Node.js"
    }
];




// post method : use to create data  
// new data is being added in last of array

app.post('/createstudent', (req, res) => {
    students.push(req.body)                               //error catched     
    res.json(students)
})






// get method : use to get data

app.get ("/students" , ( req , res) => {                  //error catched
     res.json(students)
})


// get method : getting student data by his/her id number

app.get ("/students/:id" , (req , res) => {
  let params_id = Number(req.params.id) 
  let std = students.find(function(s){
    return s.id === params_id                                     //error catched
  })
  res.json(students)
})


// put method : replacing old data with new data    by id number

app.put ("/updateStudent/:id" , (req  ,res) => {
     let params_id = Number(req.params.id) 
     let std = students.find(function(s){
    return s.id === params_id
  })
  
if( std){
  std.id = req.body.id
  std.name = req.body.name
  std.age = req.body.age
  std.course = req.body.course
  res.json(students)                 //error catched
} else{
 res.send("student not found")
}

})




// delete method : deleting data by student id number

app.delete ("/deleteStudent/:id" , (req , res) => {
     let params_id = Number(req.params.id) 
    students = students.filter(function (s){                     //error catched
         return s.id !== params_id
     })
       
     res.json(students)
})









// message which shows when server is started
app.listen(port, () => {
  console.log(`server has started on port ${port}`)
})