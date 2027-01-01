const {query}=require('express-validator')

const searchmoviesvalidator=[
    query('q')
        .trim()
        .notEmpty().withMessage('عبارت جستجو الزامی است')
        .isLength({min:2,max:100})
        .withMessage('عبارت جستجو باید بین ۲ تا ۱۰۰ کاراکتر باشد'),

    query('page')
        .optional()
        .isInt({min:1})
        .withMessage('شماره صفحه معتبر نیست'),

    query('limit')
        .optional()
        .isInt({min:1,max:50})
        .withMessage('تعداد نتایج باید بین ۱ تا ۵۰ باشد')
]

module.exports=searchmoviesvalidator