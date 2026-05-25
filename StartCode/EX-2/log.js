 const log = (req, res, next) => {
    console.log(`Method : ${req.method}`);
    console.log(`Path : ${req.path}`);
    console.log(`Query : ${JSON.stringify(req.query)}`);
    console.log(`Timestamp : ${new Date().toISOString()}`);
    next();
};

export default log;