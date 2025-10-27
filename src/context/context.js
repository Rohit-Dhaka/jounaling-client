import { useContext, createContext, useState, useEffect } from "react"
import { api } from "../utils/api"
import { useNavigate } from "react-router-dom"



const Mycontext = createContext(null)



export const ContextProver = ({children}) =>{
    const [isLogin , setIsLogin] = useState(false)
    const [ jounals , setJounals] = useState([])
    const navigate = useNavigate()


    const signup = async function(data){
        try{
            const response = await api.post('/auth/signup', data )
            console.log('singup successfully')
            console.log(response)
            return response.data;
        }
        catch(error){
            console.log(error)
        }
    }
    const login = async function (data){
        try{
            const response = await api.post('/auth/login', data)
            
            const token = response.data.token;
            localStorage.setItem('token' , token)
            return response.data;

        }
        catch(error){
            console.log(error)
        }
    }
    useEffect(() =>{
        const token = localStorage.getItem('token')
        if(token){
            setIsLogin(true)
        }
    },[])
    const logout = () =>{
        localStorage.removeItem('token')
        setIsLogin(false)
        navigate('/login')
    }
    const addJournal  = async function (data){
        try{
            const token = localStorage.getItem("token")
            const response = await api.post('journal/addjounaling', data, {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            })
            return response.data;

        }
        catch(error){
            console.log(error)
        }
    }
    const getjounal = async function(){
        try{
            const token = localStorage.getItem('token')
            const response = await api.get('journal/getjounaling', {
                headers:{
                    Authorization: `Bearer ${token}`
                }
            } )
            setJounals(response.data.getjounal)

        }
        catch(error){
            console.log(error)
        }
    }
    return(
        <Mycontext.Provider value={{signup  , login , isLogin , logout  , getjounal , jounals , addJournal} } >

            {children}
        </Mycontext.Provider>
       
    )
}
export const UseMycontext = () => useContext(Mycontext)