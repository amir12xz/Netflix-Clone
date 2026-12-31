const jwt=require('jsonwebtoken')
const usermodel=require('./../models/user')
const moviemodel=require('./../models/movie')

module.exports.deletemovie=async(req,res)=>{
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
                message:'کاربر پیدا نشد'
            })
        }

        if(user.role!=='creator'&&user.role!=='admin'){
            return res.status(403).json({
                success:false,
                message:'شما دسترسی به این بخش را ندارید'
            })
        }

        let movie

        if(user.role==='admin'){
            movie=await moviemodel.findById(id)
        }else{
            movie=await moviemodel.findOne({_id:id,createdBy:user._id})
        }

        if(!movie){
            return res.status(404).json({
                success:false,
                message:'فیلم پیدا نشد یا اجازه حذف آن را ندارید'
            })
        }

        await moviemodel.findByIdAndDelete(id)

        return res.status(200).json({
            success:true,
            message:'فیلم با موفقیت حذف شد'
        })

    }catch(err){
        if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'از حساب کاربری خارج شدید'
            })
        }
    }
}