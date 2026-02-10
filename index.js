import express from 'express';

const app = express();

//middleware
function checkroutemiddleware(req,resp,next){
    if(!req.query.age || req.query.age<18){
        resp.send('you are not elieable to access this site.');
    }else{
        next();
    }
}

function checkurlroutemiddleware(req,resp,next){
    console.log('this url is',req.url);
    
        next();
    
}

//routes

app.get('/',checkurlroutemiddleware,(req,resp)=>{
    resp.send('Home Page')
});

app.get('/login',checkurlroutemiddleware,(req,resp)=>{
    resp.send('Login Page')
});

app.get('/Users',checkroutemiddleware,checkurlroutemiddleware,(req,resp)=>{
    resp.send('Users Page')
});

app.get('/products',(req,resp)=>{
    resp.send('Products Page')
})



app.listen(8000,(req,resp)=>{
    console.log('server is running at port 1000')
})