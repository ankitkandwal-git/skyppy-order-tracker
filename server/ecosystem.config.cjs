
module.exports = {
    apps:[
        {
            name:"skyppy-backend",
            script:'server.js',
            instances: 'max',
            exec_mode: 'cluster',
            watch: false,
            env:{
                NODE_ENV: 'development',
                PORT:5000,
            },
        },
    ]
}