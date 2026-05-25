
const validate = (req, res, next) => {
    const { minCredits, maxCredits } = req.query;

    const min = minCredits !== undefined ? parseInt(minCredits) : null;
    const max = maxCredits !== undefined ? parseInt(maxCredits) : null; 

    if(min !== null && isNaN(min)) {
        return res.status(400).json({ error: 'Invalid minCredits value must be an integer' });
    }
    if(max !== null && isNaN(max)) {
        return res.status(400).json({ error: 'Invalid maxCredits value must be an integer' });
    }
    if(min !== null && max !== null && min > max) {
        return res.status(400).json({ error: 'minCredits cannot be greater than maxCredits' });
    }

    req.min = min;
    req.max = max;
    next();
};

export default validate;