function errorHandler(err, req, res, next){

    if(err.status === 401){
        return res.status(401).json({
            error: "Unauthorized",
        });
}

    res.status(500).json({
        error: err.message,
    })
}

export default errorHandler