import express from "express"

const app = express()

const PORT = 3000

let requestCount = 0

app.get("/", (req,res)=>{
    requestCount++
    res.send(`Hello from CI/CD + kubernetes app! Request #${requestCount}\n`)
})

app.get("/healthz",(req,res)=>{
    res.status(200).json({status: "ok"})
})

app.get("/readyz",(req,res)=>{
    res.status(200).json({status: "ready"})
})

app.get("/metrics", (req,res)=>{
    res.send(`app_request_count ${requestCount} \n`)
})

app.listen(PORT, ()=>{
    console.log(`Server is listening at port ${PORT}`)
})