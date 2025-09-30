import './App.css';
import ProfileCard from './components/ProfileCard';

function App() {
  return (
    <div className="App">
      <h1 style={{textAlign:'center'}}>个人资料</h1>
      <ProfileCard 
      name='lmj'
      image='https://picsum.photos/200/200?random=1'
      title='前端开发'
      description='我是一个前端开发工程师，我喜欢前端开发'
      github={[
        {
          url:'https://github.com',
          icon:'github'
        },
        {
          url:'https://www.linkedin.com',
          icon:'linkedin'
        }
      ]}
      />
    </div>
  );
}
export default App;
