const jwt=require('jsonwebtoken')
const usermodel=require('./../models/user')
const moviemodel=require('./../models/movie')
 

module.exports=async(req,res)=>{
   try{
  const token=req.cookies.token
  const id=req.params.id
        if(!token){
            return res.status(401).json({
            success:false,
            message:'لطفا وارد حساب کاربری شوید'
            })
        }
        const decode=jwt.verify(token,process.env.JWT)
        const user=await usermodel.findById(decode.id)
        if(!user){
            return res.status(404).json({
            success:false,
            message:'کاربر پیدا نشد'})
        }
        if(user.role!='admin'||user.role!='creator'){
            return res.status(403).json({
                success:false,
                message:'شما دسترسی به این بخش را ندارید'
            })
        }
  const movie=await moviemodel.findOne({createdBy:user._id,_id:id})
    return res.status(200).json({
        success:true,
        movie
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