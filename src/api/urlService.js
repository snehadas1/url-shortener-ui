import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
    baseURL: BASE_URL,
    headers:{
        'Content-Type' : 'application/json'
    }
});

//Shorten URL
export const shortenUrl = async(originalUrl, customAlias='')=>{
    const payload = {originalUrl };
    if(customAlias.trim()){
        payload.customAlias = customAlias.trim();

    }

    const response = await api.post('/api/v1/shorten',payload);
    return response.data;
}