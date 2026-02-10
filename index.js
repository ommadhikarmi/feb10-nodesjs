import express from "express";

const app = express();

// function Check_Age(req, resp, next) {
//     const age = Number(req.query.age);
//     if(age >= 18){
//          next();
//     }else{
//        resp.send('you must be 18 or 18+ to access this page')
//     }
// }
// app.use(Check_Age);

function Check_ip(req, resp, next) {
    const ip = req.socket.remoteAddress
    console.log(ip);
    if(ip.includes('172.30.55.140')){
        resp.send('you cannot access this ip')
    }else{
    next();
    }

  
}
app.use(Check_ip);

app.get("/", (req, resp) => {
  resp.send("<h1>home page</h1>");
});

app.get("/login", (req, resp) => {
  resp.send("<h1>login page</h1>");
});

app.get("/admin", (req, resp) => {
  resp.send("<h1>admin page</h1>");
});

app.listen(1000, (req, resp) => {
  console.log("server is running at port(1000)");
});
