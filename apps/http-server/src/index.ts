import express from 'express';
import client, { prisma } from '@repo/db/client'
const app = express();

app.use(express.json());

app.get('/',async(req,res)=>{
    const user = await prisma.user.findFirst();
    res.send(user);
})

app.post('/signup',async(req,res)=>{
    const {username,password} = req.body;
    try{
        const response = await client.prisma.user.create({
            data:{
                username:username,
                password:password
            }
        })
        res.status(200).json({message:"signed up"})
    }catch(err){
        res.send(err);
    }
})

app.put('/',(req,res)=>{

})

app.listen(5001,()=>{
    console.log("app is listening on the port 5001");
})