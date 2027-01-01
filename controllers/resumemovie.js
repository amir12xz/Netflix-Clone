
const watchhistorymodel=require('./../models/watchhistory')
const moviemodel=require('./../models/movie')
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
        const movieId=req.params.id

        const movie=await moviemodel.findOne({
            _id:movieId,
            status:'published'
        })

        if(!movie){
            return res.status(404).json({
                success:false,
                message:'فیلم مورد نظر پیدا نشد'
            })
        }

        const history=await watchhistorymodel.findOne({
            user:decoded.id,
            movie:movieId
        })

        return res.status(200).json({
            success:true,
            movie,
            lastPosition:history?history.lastPosition:0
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
