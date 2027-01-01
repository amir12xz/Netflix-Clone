
const watchhistorymodel=require('./../models/watchhistory')

module.exports.getcontinuewatching=async(req,res)=>{
    try{
        const token=req.cookies.token
        const jwt=require('jsonwebtoken')
        const decoded=jwt.verify(token,process.env.JWT)

        const history=await watchhistorymodel.find({
            user:decoded.id,
            completed:false,
            lastPosition:{$gt:0}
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
