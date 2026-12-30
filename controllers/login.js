const usermodel=require('./../models/user')
const otpmodel=require('./../models/otp')
const codemaker=require('./../config/codemaker')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcrypt')

module.exports.enterinformation = async (req, res) => {
    try {
        const { phone, password } = req.body

        const user = await usermodel.findOne({ phone })

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'شماره تلفن یا رمز عبور اشتباه است'
            })
        }

        if (!user.isVerified) {
            return res.status(403).json({
                success: false,
                message: 'حساب شما احراز هویت نشده است'
            })
        }

        if (!user.isActive) {
            return res.status(403).json({
                success: false,
                message: 'اکانت شما مسدود شده است'
            })
        }

        const checkpassword = await bcrypt.compare(password, user.password)

        if (!checkpassword) {
            return res.status(401).json({
                success: false,
                message: 'شماره تلفن یا رمز عبور اشتباه است'
            })
        }

        const temptoken = jwt.sign(
            { id: user._id },
            process.env.JWT,
            { expiresIn: '10m' }
        )

        res.cookie('temptoken', temptoken, {
            maxAge: 10 * 60 * 1000
        })

        const oldotp = await otpmodel.findOne({ phone })

        if (oldotp) {
            const datenow = Date.now()

            if (datenow - oldotp.createdAt.getTime() < 60 * 1000) {
                return res.status(429).json({
                    success: false,
                    message: 'کد قبلی هنوز معتبر است'
                })
            }

            await otpmodel.deleteOne({ _id: oldotp._id })
        }

        const code = codemaker()

        await otpmodel.create({
            phone,
            code
        })

        return res.status(200).json({
            success: true,
            message: 'کد تأیید ارسال شد'
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'خطای سرور'
        })
    }
}

module.exports.enterotp = async (req, res) => {
    try {
        const { code } = req.body
        const temptokenc = req.cookies.temptoken

        if (!temptokenc) {
            return res.status(401).json({
                success: false,
                message: 'مهلت ورود به پایان رسیده است'
            })
        }

        const decoded = jwt.verify(temptokenc, process.env.JWT)

        const user = await usermodel.findById(decoded.id)

        if (!user || !user.isVerified || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'کاربر معتبر نیست'
            })
        }

        const otp = await otpmodel.findOne({ phone: user.phone })

        if (!otp) {
            return res.status(400).json({
                success: false,
                message: 'کد تأیید پیدا نشد'
            })
        }

        const datenow = Date.now()

        if (datenow - otp.createdAt.getTime() > 60 * 1000) {
            await otpmodel.deleteOne({ _id: otp._id })

            return res.status(400).json({
                success: false,
                message: 'کد منقضی شده است'
            })
        }

        if (otp.tries >= 5) {
            await otpmodel.deleteOne({ _id: otp._id })

            return res.status(429).json({
                success: false,
                message: 'تعداد تلاش‌های شما بیش از حد مجاز است'
            })
        }

        if (otp.code !== code) {
            otp.tries += 1
            await otp.save()

            if (otp.tries >= 5) {
                await otpmodel.deleteOne({ _id: otp._id })

                return res.status(429).json({
                    success: false,
                    message: 'تعداد تلاش‌های شما بیش از حد مجاز است'
                })
            }

            return res.status(400).json({
                success: false,
                message: 'کد وارد شده اشتباه است'
            })
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT,
            { expiresIn: '7d' }
        )

        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60 * 1000
        })

        await otpmodel.deleteOne({ _id: otp._id })

        res.clearCookie('temptoken')

        return res.status(200).json({
            success: true,
            message: 'با موفقیت وارد حساب خود شدید'
        })

    } catch (err) {
        if (
            err.name === 'TokenExpiredError' ||
            err.name === 'JsonWebTokenError'
        ) {
            res.clearCookie('temptoken')

            return res.status(401).json({
                success: false,
                message: 'توکن نامعتبر یا منقضی شده است'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'خطای سرور'
        })
    }
}

module.exports.otpagain = async (req, res) => {
    try {
        const temptokenc = req.cookies.temptoken

        if (!temptokenc) {
            return res.status(401).json({
                success: false,
                message: 'مهلت ورود به پایان رسیده است'
            })
        }

        const decoded = jwt.verify(temptokenc, process.env.JWT)

        const user = await usermodel.findById(decoded.id)

        if (!user || !user.isVerified || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: 'کاربر معتبر نیست'
            })
        }

        const checkotp = await otpmodel.findOne({
            phone: user.phone
        })

        if (checkotp) {
            const datenow = Date.now()

            if (datenow - checkotp.createdAt.getTime() < 60 * 1000) {
                return res.status(429).json({
                    success: false,
                    message: 'کد قبلی هنوز معتبر است'
                })
            }

            await otpmodel.deleteOne({ _id: checkotp._id })
        }

        const code = codemaker()

        await otpmodel.create({
            phone: user.phone,
            code
        })

        return res.status(200).json({
            success: true,
            message: 'کد جدید ارسال شد'
        })

    } catch (err) {
        if (
            err.name === 'TokenExpiredError' ||
            err.name === 'JsonWebTokenError'
        ) {
            res.clearCookie('temptoken')

            return res.status(401).json({
                success: false,
                message: 'توکن نامعتبر یا منقضی شده است'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'خطای سرور'
        })
    }
}