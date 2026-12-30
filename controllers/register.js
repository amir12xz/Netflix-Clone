const usermodel=require('./../models/user')
const otpmodel=require('./../models/otp')
const codemaker=require('./../config/codemaker')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')

module.exports.enterinformation=async(req,res,next)=>{
    try{
    const {name,lastname,phone,password}=req.body
    const isuserexist=await usermodel.findOne({phone:phone })

    const temptokenc=req.cookies.temptoken
    const Temptoken=jwt.verify(temptokenc,process.env.JWT)

    if(temptokenc)
        return res.status(409).json({
    success:false,
    message:'عملیات قبلی تمام نشده است'
    })

    if(isuserexist &&isuserexist.isVerified==true){
        return res.status(409).json({
            success:false,
            message:'این شماره تلفن قبلا ثبت شده است'
        })
    }


    const hashedpassword=await bcrypt.hash(password,10)

    if(isuserexist&&isuserexist.isVerified==false){
    isuserexist.name=name
    isuserexist.lastname=lastname
    isuserexist.password=hashedpassword
    await isuserexist.save()
    const temptoken=jwt.sign({id:isuserexist._id },process.env.JWT,{expiresIn:'10m'})
    res.cookie('temptoken', temptoken,{maxAge: 10 * 60 * 1000 })

    const code=codemaker()

    const newotp=await otpmodel.create({phone,code})

    return res.status(200).json({
        success:true,
        message:'کد با موفقیت ارسال شد'
    })
    }

    const tempuser=await usermodel.create({name,lastname,phone,password:hashedpassword})
    const temptoken=jwt.sign({id:tempuser._id },process.env.JWT,{expiresIn:'10m'})
    res.cookie('temptoken', temptoken,{maxAge: 10 * 60 * 1000 })

    const code=codemaker()

    const newotp=await otpmodel.create({phone,code})

    return res.status(200).json({
        success:true,
        message:'کد با موفقیت ارسال شد'
    })
    }catch(err){
   if (err.name==='TokenExpiredError') {
     res.clearCookie('temptoken')
      return res.status(401).json({
        success: false,
        message:'مشکلی پیش آمده لطفا مجدد امتحان کنید ',
      })
   
    }
     res.clearCookie('temptoken')
    return res.status(401).json({
      success:false,
      message:'مشکلی پیش آمده لطفا مجدد امتحان کنید ',
    })
  }
}

module.exports.enterotp=async(req,res)=>{
try{
    const code=req.body.code
    const temptokenc=req.cookies.temptoken
    
    if(!temptokenc)
    return res.status(409).json({
    success:false,
    message:'مهلت ثبت نام به پایان رسیده است'
    })

    const userid=jwt.verify(temptokenc,process.env.JWT)
    const user=await usermodel.findById(userid.id)

    if(!user){
    return res.status(404).json({
    success:false,
    message:'کاربر پیدا نشد'
    })
    }

    const datenow=Date.now()
    const otp=await otpmodel.findOne({phone:user.phone})
    if(otp){
        const createdtime=otp.createdAt.getTime()
        if(datenow-createdtime>60*1000){
        await otpmodel.deleteOne({_id:otp._id})
        return res.status(400).json({
        success:false,
        message:'کد منقضی شده است '}) 
        }

if (otp.tries>=5){
    await otpmodel.deleteOne({_id:otp._id})
    return res.status(429).json({
        success:false,
        message:'بیش از حد مجاز کد وارد کردید دوباره درخواست کد کنید'
    })
}

    if(otp.code!=code){
        otp.tries+=1
        await otp.save()
        return res.status(400).json({
            success:false,
            message:'کد اشتباه است'
        })
    }
    const token=jwt.sign({id:user._id },process.env.JWT,{expiresIn:'7d'})
    res.cookie('token',token,{maxAge:7 * 24 * 60 * 60 * 1000})
    user.isVerified=true
    await user.save()
    await otpmodel.deleteOne({_id:otp._id})
    res.clearCookie('temptoken')
    return res.status(201).json({
        success:true,
        message:'با موفقیت ثبت نام شدید'
    })
    }
    return  res.status(401).json({
        success:false,
        message:'کد منقضی شده کد جدید درخواست کنید'
    })
}catch(err){
       if (err.name==='TokenExpiredError') {
     res.clearCookie('temptoken')
      return res.status(401).json({
        success: false,
        message:'مشکلی پیش آمده لطفا مجدد امتحان کنید ',
      })
    }
return res.status(500).json({
 success:false,
 message:'سرور به مشکل بر خورده است بعدا امتحان کنید '
})
}
}

module.exports.otpagain=async(req,res)=>{
try{
        const temptokenc=req.cookies.temptoken
    
    if(!temptokenc)
    return res.status(409).json({
    success:false,
    message:'مهلت ثبت نام به پایان رسیده است'
    })
    const decode=jwt.verify(temptokenc,process.env.JWT)

    const user=await usermodel.findById(decode.id)
    if(!user){
    return res.status(404).json({
    success:false,
    message:'کاربر پیدا نشد'
    })
    }

    const checkotp=await otpmodel.findOne({phone:user.phone})
if (checkotp){
    const datenow=Date.now()

    if (datenow-checkotp.createdAt.getTime()<60*1000) {
        return res.status(429).json({
            success:false,
            message:'کد قبلی منقضی نشده است'
        })
    }
    await otpmodel.deleteOne({ _id:checkotp._id})
}
    const code=codemaker()
    await otpmodel.create({
        phone:user.phone,
        code
    })

    return res.status(200).json({
        success:true,
        message:'کد ارسال شد'
    })
}catch(err){
    if (err.name==='TokenExpiredError') {
     res.clearCookie('temptoken')
      return res.status(401).json({
        success: false,
        message:'مشکلی پیش آمده لطفا مجدد امتحان کنید ',
      })
    }
return res.status(500).json({
 success:false,
 message:'سرور به مشکل بر خورده است بعدا امتحان کنید '
})
}
}