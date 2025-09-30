import React, { useState } from 'react';

// 添加任务的表单组件，含一个输入框和一个提交按钮
// 声明TodoForm组件，接收addTodo作为props
const TodoForm = ({ addTodo }) => {
  const [input, setInput] = useState(''); // 声明input状态，初始值为空字符串

  // 声明handleSubmit函数，用于处理表单提交事件，e为处理DOM事件的对象
  const handleSubmit = (e) => {
    e.preventDefault(); // 阻止表单的默认提交行为
    if (!input.trim()) return;
    addTodo(input); // 调用addTodo函数，将input的值作为参数传入
    setInput(''); // input重置为空字符串
  };

  return (
    // form接受用户输入，用户提交表单触发handleSubmit函数
    // input接受用户输入，onChange事件触发setInput函数,placeholder为输入框的提示文字,value为输入框的值
    //button用户点击后触发handleSubmit函数
    //i在按钮中显示一个图标
    <form onSubmit={handleSubmit} className="mb-6">   
      <div className="flex">
        <input
          type="text"
          placeholder="添加新任务..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-r-lg transition-colors duration-200 flex items-center"
        >
          <i className="fa fa-plus mr-2"></i> 添加
        </button>
      </div>
    </form>
  );
};

export default TodoForm;