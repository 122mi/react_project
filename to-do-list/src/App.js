import React, { useState } from 'react';
import TodoForm from './components/todoform';
import TodoList from './components/todolist';
import './App.css';

// 添加、标记、删除任务
function App() {
  // 存储任务列表，设置初始值为空数组。useState管理状态，setTodos更新任务状态
  const [todos, setTodos] = useState([]); 
  /**
 *addTodo添加任务：newTodo新任务对象，id当前时间戳生成唯一id，text输入框内容，completed默认任务未完成
 *setTodos更新todos状态，将todos数组中所有元素展开，和newTodo合并成新数组
 */ 
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };
/**  toggleComplete切换任务完成状态：
  根据id找到数组中对应任务，展开复制todo所有属性值到新对象，并更新completed状态*/
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
/**  deleteTodo删除任务：过滤掉id不等于传入id的任务，更新todos状态*/
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="text-3xl font-bold text-center mb-8">To-Do List</h1>
      {/* 添加新任务表单，addTodo作为props传给TodoForm组件 */}
      <TodoForm addTodo={addTodo} />
      {/* 任务列表渲染所有代办任务并展示，共3个props */}
      <TodoList
        todos={todos}
        toggleComplete={toggleComplete}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;