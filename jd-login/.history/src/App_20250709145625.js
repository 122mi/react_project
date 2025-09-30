import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';
function App() {

  return <BrowserRouter>
    <Routes>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
}

// 用来作为 404 页面的组件
const NotFound = () => {
  return <div>你来到了没有知识的荒原</div>
}
export default App;