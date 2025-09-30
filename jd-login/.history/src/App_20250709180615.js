import { useState,useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';
// function App() {
//   return <BrowserRouter>
//     <Routes>
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   </BrowserRouter>
// }
function App() {
  const [data,setData] = useState(null);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState(null);
  useEffect(()=>{
    fetch('https://https://www.google.com/search?q=aPI.github.com.github.com/users/octocat')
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
// 用来作为 404 页面的组件
// const NotFound = () => {
//   return <div>你来到了没有知识的荒原</div>
// };
export default App;