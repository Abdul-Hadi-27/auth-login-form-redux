import { useDispatch, useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
     const{isAuthenticated}=useSelector((state)=>state.auth)
     const dispatch=useDispatch()
     if(!isAuthenticated){
        return <Navigate to='/' replace/>
     }
     return children;
  return (
    <div>ProtectedRoute</div>
  )
}

export default ProtectedRoute