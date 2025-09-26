import axois from 'axios';

const customFetch = axois.create({
    baseURL: 'https://api.unsplash.com/search',
})
export default customFetch;