module.exports=(req,res)=>{

        res.clearCookie('token')

        return res.status(200).json({
            success:true,
            message:'با موفقیت از حساب کاربری خارج شدید.'
        })

}