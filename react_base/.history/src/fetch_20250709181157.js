import { useState,useEffect } from 'react';

function App() {
  const [data,setData] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  useEffect(()=>{
    fetch('https://api.github.com/users/octocat')
    .then(res=>{
      if(!res.ok){
        throw Error('could not fetch data for the resource');
      }
      return res.json();
    })
    .then(data=>{
      setData(data);
      setLoading(false);
    })
    .catch(error=>{
      setError(error);
      setLoading(false);
    })
  },[]);
  if(loading){
    return <div>loading...</div>
  }
  if(error){
    return <div>Error: {error.message}</div>
  }
  return(
    <div>
      <h1>GitHub User Data</h1>
      <p><strong>Username:</strong> {data.login}</p>
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Bio:</strong> {data.bio}</p>
      <img src={data.avatar_url} alt="Avatar" style={{ width: '100px', borderRadius: '50%' }} />
    </div>
  )
}

export default App;