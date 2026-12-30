const server=require('./app')
const mongo=require('mongoose')

async function start(){

try{
await mongo.connect(process.env.MONGO_URL)
}catch(err){
console.log('faild to start mongodb')
}

server.listen(process.env.PORT,()=>console.log('server run'))
}
start()