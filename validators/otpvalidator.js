const { body}=require('express-validator')

const otpvalidator=[
  body('code')
    .trim()
    .notEmpty().withMessage('کد تأیید الزامی است')
    .isLength({ min: 5, max: 5 }).withMessage('کد تأیید باید ۵ رقم باشد')
    .matches(/^[0-9]{5}$/).withMessage('کد تأیید فقط باید شامل اعداد باشد'),
]

module.exports=otpvalidator