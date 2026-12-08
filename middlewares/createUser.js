var User = require("../models/user").User;


module.exports = async function(req, res, next) {
    res.locals.user = null

    try {
        // пользователя ищем только если в сессии уже есть его _id
        if (req.session.user_id) {
            var user = await User.findById(req.session.user_id);
            if (user) {
                res.locals.user = user;
            }
        }
        next();
    } catch (err) {
        next(err);
    }
}
