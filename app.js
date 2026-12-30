const express=require('express')
const helmet=require('helmet')
const cookie_parser=require('cookie-parser')
const path=require('path')
const cors=require('cors')
require('dotenv').config()
//-----------------------
const authrouter=require('./routers/auth')
const profile=require('./routers/profile')
const movie=require('./routers/movie')


const app=express()
app.use(express.json({limit:'10kb',strict:true}))
app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended:true}))
app.use(helmet())
app.use(cookie_parser())
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}))
//--------------------------------
app.use('/auth',authrouter)
app.use('/profile',profile)
app.use('/movie',movie)


app.use((req,res)=>{
    return res.render('404')
})


module.exports=app