import axios, { AxiosResponse } from 'axios'
import { Customer } from '../interface/Customer'
const apiUrl = import.meta.env;
console.log("baseApi", apiUrl)
export const userCustomApis = () => {
    const list = (): Promise<AxiosResponse<Customer[]>> => {
        return axios.get(`${apiUrl}/customers`);
    }
    return {list}
}