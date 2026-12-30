const usermodel=require('./../models/user')
const jwt=require('jsonwebtoken')

module.exports=async(req,res)=>{
    try{
    const token=req.cookies.token
    if(!token){
        return res.status(401).json({
            success:false,
            message:'لطفا وارد حساب کاربری شوید'
        })
    }
    const decode=jwt.verify(token,process.env.JWT)
    const user=await usermodel.findById(decode.id).select('-password')
    if(!user)
        return res.staus(404).json({
        success:false,
        message:'کاربر پیدا نشد'})

    return res.status(200).json({
        success:true,
        user
    })
    }catch(err){
        if (err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:' از حساب کاربری خارج شدید'
            })
        }
        return res.status(500).json({
        success: false,
        message: 'خطای سرور'
        })
    }
}