

async function Home() {

 const response  =  await fetch('http://localhost:3000/api/')
 const result = await response.json()

 
  return (
    <div>{result.message}</div>
  )
}

export default Home
