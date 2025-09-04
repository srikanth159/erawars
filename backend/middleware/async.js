const asyncWrapper = (fn) => {
    return async (req, res, next) => {
        try {
            await fn(req, res, next);
        } catch (error) {
            // Pass the error directly to next()
            next(error);
        }
    };
};

module.exports = asyncWrapper;
