import axios from 'axios'
import { useEffect, useState } from 'react'
import Card from './components/Card'

const App = () => {

  const [userData, setuserData] = useState([])

  const [index, setindex] = useState(1)

  const getData = async()=>{
   const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
   setuserData(response.data)  
  }

  useEffect(function(){
    getData()
  },[index])


  let printUserData = <h3 className='text-gray-300 font-semibold text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 '>Loading...</h3>

  if(userData.length>0){
    printUserData = userData.map(function(elem, idx){
      return <div key={idx}>
         <Card elem={elem} />
      </div>
    })
  }

  return (
    <div className="bg-black overflow-auto h-screen text-white">

      <div className='flex h-[82%] flex-wrap gap-4'>
        {printUserData}
      </div>

      <div className='flex justify-center gap-6 items-center p-4'>
        <button style={{opacity: index==1 ? 0.6 : 1}} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={()=>{
          if(index>1){
            setindex(index-1)
            setuserData([])
          }
        }}
        >Prev</button>
        <h4>Page {index}</h4>
        <button className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
        onClick={()=>{
          setuserData([])
          setindex(index+1)
        }}
        >next</button>
      </div>
    </div>
  )
}

export default App
