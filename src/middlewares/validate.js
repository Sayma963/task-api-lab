const validate = (schema) => (req, res, next) => {
    if (req.body == null) {
        return res.status(400).json({
            status: 'fail',
            errors: [
                { field: 'body', message: 'Request body must be valid JSON' }
            ]
        });
    }

    const result = schema.safeParse(req.body);

    if (!result.success) {
        return res.status(400).json({
            status: 'fail',
            errors: result.error.issues.map(issue => ({
                field: issue.path.length ? issue.path.join('.') : 'body',
                message: issue.message
            }))
        });
    }

    req.body = result.data;
    next();
};

module.exports = validate;
