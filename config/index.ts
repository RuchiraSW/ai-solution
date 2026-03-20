export const config = {
    modelParameters: {
        learningRate: 0.01,
        epochs: 100,
        batchSize: 32,
    },
    environment: {
        apiUrl: process.env.API_URL || 'http://localhost:3000',
        logLevel: process.env.LOG_LEVEL || 'info',
    },
};