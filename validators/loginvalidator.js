const {body}=require('express-validator');

const loginvalidator=[
  body('phone')
    .trim()
    .notEmpty().withMessage('شماره موبایل الزامی است')
    .matches(/^09[0-9]{9}$/).withMessage('شماره موبایل باید با ۰۹ شروع شده و ۱۱ رقم باشد (مثال: 09123456789)'),

  body('password')
    .notEmpty().withMessage('رمز عبور الزامی است')
    .isLength({ min: 8 }).withMessage('رمز عبور باید حداقل ۸ کاراکتر باشد')
    .matches(/[a-z]/).withMessage('رمز عبور باید حداقل یک حرف کوچک انگلیسی داشته باشد')
    .matches(/[A-Z]/).withMessage('رمز عبور باید حداقل یک حرف بزرگ انگلیسی داشته باشد')
    .matches(/[0-9]/).withMessage('رمز عبور باید حداقل یک عدد داشته باشد')
    .matches(/[!@#$%^&*(),.?":{}|<>]/).withMessage('رمز عبور باید حداقل یک کاراکتر خاص داشته باشد'),
]

module.exports=loginvalidator