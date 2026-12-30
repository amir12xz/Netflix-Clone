const express=require('express')
const router=express.Router()
const islogin=require('./../middlewares/islogin')

router.post('/createmovie',islogin)


module .exports=router