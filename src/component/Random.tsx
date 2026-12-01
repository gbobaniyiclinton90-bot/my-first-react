import  { useEffect } from 'react'

const Random =() => {

    useEffect(() => {
     console.log('Random component mounted');

     return ()=>{
        console.log('i am ready to use')
     }
    }, [])


    return (
        <div>
            <h1>Random</h1>
            lets see if this works

        </div>
    )
}

export default Random
