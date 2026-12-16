import swaggerJsdocs from 'swagger-jsdoc';

const options = {
    definition: {
        openai: '3.0.0',
        info:{
            title: 'Skyppy order tracker API',
            version: '1.0.0',
            description: "Production-ready backend API docs"
        },
        server:[
            {
                url:'http://localhost:5000',
            }
        ]
    },
    apis : ['./src/routes/.js']
};

const swaggerSpec = swaggerJsdocs(options)
export default swaggerSpec