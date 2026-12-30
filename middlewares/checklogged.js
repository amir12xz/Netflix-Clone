const jwt=require('jsonwebtoken')
module.exports.isnotlogin = async (req, res, next) => {
    try {
        const token = req.cookies.token

        if (!token) {
            return next()
        }

        jwt.verify(token, process.env.JWT)

        return res.status(403).json({
            success: false,
            message: 'شما قبلاً وارد حساب کاربری شده‌اید'
        })

    } catch (err) {
        if (
            err.name === 'TokenExpiredError' ||
            err.name === 'JsonWebTokenError'
        ) {
            res.clearCookie('token')
            return next()
        }

        return res.status(500).json({
            success: false,
            message: 'خطای سرور'
        })
    }
}