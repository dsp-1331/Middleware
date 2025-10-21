const express= require("express");
const app= express();

const port= 5000;
app.use(express.urlencoded({extended:true}));

app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
});

// app.use((req,res,next)=>{
//     console.log(`Middlewware is sending this reply`);
//     console.log("I'm 1st middleware");
//     next();
// });

// app.use((req,res,next)=>{
//     console.log('This is 2nd middleware');
//     next();
// });

//this middleware run for all
const forall= (req,res,next)=>{
    console.log('This is 2nd middleware');
    next();
};


// ---------Create utility middleware functions
// app.use("/", (req,res,next)=>{
//     console.log("this is middleware running");
//     req.time= new Date(Date.now()).toString();
//     console.log(req.path, req.hostname, req.method, req.query,req.time);
//     console.log("Name: ", req.query.name);
//     next();
// });

//Creating specific path middlewares
app.use("/random",(req,res,next)=>{
    console.log("I am only run for random middleware");
    next();
});

//api token as a query string - middleware
// app.use("/api", (req,res,next)=>{
//     let {token}= req.query;
//     // console.log(req.query); // print obj
//     // console.log(token); // acees data
//     if(token==="giveaccess"){
//         return next();
//     }
//     res.send("Request is Denied !!!!");
// });

// -- Multiple middle wares
const checkToken= (req,res,next)=>{
    let {token}= req.query;
    if(token === 'giveaccess'){
        return next();
    }
    // throw new Error("ACCESS DENIED !!!");
    res.send("ACCESS DENIED !!!");

};

//Routes
app.get("/",(req,res)=>{
    res.send("Hi, I am root");
});

app.get("/random",(req,res)=>{
    res.send("I am random");
});

//Error handling
// app.get("/wrong",(req,res)=>{
//     abcd= abcd;
// });

//api token as a query string

// //multiple middleware using seperate argument
// app.use("/api", checkToken,(req,res)=>{
//     res.send("Data");
// });

//multiple middleware using array 
const middlewareChain= [forall, checkToken];
app.use("/api", middlewareChain,(req,res)=>{
    res.send("Data");
});



//Creating 404 middleware- page not found
//This one has only 3 parameters — (req, res, next) — and Express automatically calls it if no other route matched earlier.
app.use((req,res,next)=>{
    res.status(404).send("Page not found. ");
});


//Error handling middleware
app.use((err,req,res,next)=>{
console.error(err.stack);
res.status(500).send("Something went wrong");
})