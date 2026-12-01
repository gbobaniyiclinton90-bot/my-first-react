import  { useState, useEffect } from 'react'

// const Random =() => {

//     useEffect(() => {
//      console.log('Random component mounted');

//      return ()=>{
//         console.log('i am ready to use')
//      }
//     }, [])


//     return (
//         <div>
//             <h1>Random</h1>
//             lets see if this works
//         </div>
//     )
// }

type user = {
    id: number;
    name: string;
    email: string;
}


const Random = () => {

   const [loading,setlaoding] = useState(true)
   const [error,seterror] = useState('')
   const [user,setuser] = useState<user[]>([])

  return (
    <div>
      <h1>User gallery</h1>
      {loading && <p>Loading please wait</p>}
      
    </div>
  )
}

export default Random


