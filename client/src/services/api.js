import axios from 'axios';

export default axios.create({
    // Base URL includes /api/v1 for versioned backend routes
    baseURL: 'http://localhost:5000/api/v1'
});