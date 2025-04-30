import {userCustomApis} from '../api/userCustomApis'

export const useCustomerRepository=()=>{
const customerApi=userCustomApis();
console.log("list in repository1")

const list=async()=>{
try{
console.log("list in repository",customerApi)
}catch(error){

}finally{

}
}
}