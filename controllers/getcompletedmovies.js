
const watchhistorymodel=require('./../models/watchhistory')
const jwt=require('jsonwebtoken')

module.exports=async(req,res)=>{
    try{
        const token=req.cookies.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:'لطفاً وارد حساب کاربری خود شوید'
            })
        }

        const decoded=jwt.verify(token,process.env.JWT)

        const history=await watchhistorymodel.find({
            user:decoded.id,
            completed:true
        })
        .populate('movie')
        .sort({lastWatchedAt:-1})

        return res.status(200).json({
            success:true,
            history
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
