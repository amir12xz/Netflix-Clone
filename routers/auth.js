const express=require('express')
const ratelimit=require('express-rate-limit')
const router=express.Router()
const validator=require('./../middlewares/validator')
const { isnotlogin } = require('./../middlewares/checklogged')
const registervalidator=require('./../validators/registervalidator')
const otpvalidator=require('./../validators/otpvalidator')
const register=require('./../controllers/register')
const loginvalidator = require('../validators/loginvalidator')
const login=require('./../controllers/login')


const otpLimiter = ratelimit({
    windowMs:60*1000,
    max:1,
    standardHeaders:true,
    legacyHeaders:false
})

router.post('/register/enterinfo', isnotlogin, registervalidator, validator, register.enterinformation)
router.post('/register/enterotp', isnotlogin, otpvalidator, validator, register.enterotp)
router.post('/otpagain', isnotlogin, otpLimiter, register.otpagain)

router.post('/login/enterinformation', isnotlogin, loginvalidator, validator, login.enterinformation)
router.post('/login/enterotp', isnotlogin, otpvalidator, validator, login.enterotp)
router.post('/otpagain', isnotlogin, otpLimiter, login.otpagain)

module.exports=router