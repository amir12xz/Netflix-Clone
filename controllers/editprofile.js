const jwt=require('jsonwebtoken')
const usermodel=require('./../models/user')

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
    const user=await usermodel.findById(decode.id)
    if(!user)
    return res.status(404).json({
        success:false,
        message:'کاربر پیدا نشد'})

    const{name,lastname}=req.body
    const profilepath=req.file?.filename
    if(name)
        user.name=name
    if(lastname)
        user.lastname=lastname
    if(profilepath)
        user.avatar=profilepath
    await user.save()
    return res.status(200).json({
        success:true,
        message:'پروفایل ویرایش شد'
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