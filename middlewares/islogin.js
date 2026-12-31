const usermodel=require('./../models/user')
const jwt=require('jsonwebtoken')

module.exports.islogin=async(req,res,next)=>{
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:'لطفاً وارد حساب کاربری خود شوید'
            })
        }

        const decoded=jwt.verify(token,process.env.JWT)
        const user=await usermodel.findById(decoded.id)

        if(!user){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'حساب کاربری شما یافت نشد، مجدداً وارد شوید'
            })
        }

        if(!user.isActive){
            res.clearCookie('token')
            return res.status(403).json({
                success:false,
                message:'حساب کاربری شما مسدود شده است'
            })
        }

        req.user=user
        return next()

    }catch(err){
        if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'نشست شما منقضی شده است، لطفاً مجدداً وارد شوید'
            })
        }

        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}