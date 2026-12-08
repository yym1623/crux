import axios from 'axios'

const instance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})



instance.interceptors.request.use(

)

instance.interceptors.response.use(

)


export default instance