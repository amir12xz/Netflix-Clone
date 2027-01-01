
const {body}=require('express-validator')

module.exports=[
    body('text')
        .trim()
        .notEmpty()
        .withMessage('متن کامنت الزامی است')
        .isLength({max:1000})
        .withMessage('متن کامنت نباید بیشتر از ۱۰۰۰ کاراکتر باشد'),

    body('rating')
        .notEmpty()
        .withMessage('امتیازدهی الزامی است')
        .bail()
        .isInt({min:1,max:5})
        .withMessage('امتیاز باید عددی بین ۱ تا ۵ باشد')
]
