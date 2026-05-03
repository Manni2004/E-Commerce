import axios from "axios";


const ProductApi = axios.create({
    baseURL: 'https://fakestoreapi.com/products'
});


export default ProductApi;