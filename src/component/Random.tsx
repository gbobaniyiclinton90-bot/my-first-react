import  { useEffect } from 'react'

const Random =() => {

    useEffect(() => {
     console.log('Random component mounted');
    }, [])


    return (
        <div>
            <h1>Random</h1>
        </div>
    )
}

export default Random
