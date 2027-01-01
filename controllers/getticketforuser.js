
const ticketmodel=require('./../models/ticket')
const jwt=require('jsonwebtoken')

module.exports.getmytickets=async(req,res)=>{
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:'لطفاً وارد حساب کاربری خود شوید'
            })
        }

        const decoded=jwt.verify(token,process.env.JWT)

        const tickets=await ticketmodel.find({
            user:decoded.id
        }).sort({createdAt:-1})

        return res.status(200).json({
            success:true,
            tickets
        })

    }catch(err){
        if(err.name==='TokenExpiredError'||err.name==='JsonWebTokenError'){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'لطفاً مجدداً وارد حساب کاربری خود شوید'
            })
        }

        return res.status(500).json({
            success:false,
            message:'خطای سرور'
        })
    }
}
