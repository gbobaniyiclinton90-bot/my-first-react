import type { ifError } from 'assert';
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


   useEffect(()=>{

    const disaplayUser = async () =>{
        try {
          const response = await fetch("https://jsonplaceholder.typeicode.com/users")

         if(!Response.ok){
                throw new Error('failed to get users')

            }

            const data = await response.json()
            setuser(data)
            
        } catch (errow) {
            seterror(
                errror.message)

            )

        }

    }
   }[],)


  return (
    <div>
      <h1>User gallery</h1>
      {loading && <p>Loading please wait</p>}

    </div>
  )
}

export default Random


