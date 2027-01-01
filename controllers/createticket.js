const ticketmodel=require('./../models/ticket')
const jwt=require('jsonwebtoken')
const usermodel=require('./../models/user')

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
        const user=await usermodel.findById(decoded.id)

        if(!user||!user.isActive){
            res.clearCookie('token')
            return res.status(401).json({
                success:false,
                message:'لطفاً مجدداً وارد حساب کاربری خود شوید'
            })
        }

        const {subject,message}=req.body

        const ticket=await ticketmodel.create({
            user:decoded.id,
            subject,
            message
        })

        return res.status(201).json({
            success:true,
            message:'تیکت با موفقیت ثبت شد',
            ticket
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
