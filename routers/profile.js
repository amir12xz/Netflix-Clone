const express=require('express')
const router=express.Router()
const islog=require('./../middlewares/islogin')
const logout=require('./../controllers/logout')
const showprofile=require('./../controllers/showprofile')
const editprofile=require('./../controllers/editprofile')
const profileuploader=require('./../config/uploadprofile')
const validator=require('./../middlewares/validator')
const editprofilevalidator=require('./../validators/editprofile')

router.post('/logout',islog,logout)
router.get('/showprofile',islog,showprofile)
router.post('/editprofile',islog,editprofilevalidator,validator,profileuploader.single('profile'),editprofile)

module .exports=router