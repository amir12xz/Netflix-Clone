
const {body}=require('express-validator')

module.exports=[
    body('subject')
        .trim()
        .notEmpty()
        .withMessage('موضوع تیکت الزامی است')
        .isLength({max:150})
        .withMessage('موضوع نباید بیشتر از ۱۵۰ کاراکتر باشد'),

    body('message')
        .trim()
        .notEmpty()
        .withMessage('متن تیکت الزامی است')
        .isLength({max:3000})
        .withMessage('متن تیکت نباید بیشتر از ۳۰۰۰ کاراکتر باشد')
]
