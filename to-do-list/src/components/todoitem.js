import React from 'react';
/**展示和操作单个任务项
 * @param {Object} todo - 任务对象
 * @param {Function} toggleComplete - 切换任务完成状态
 * @param {Function} deleteTodo - 删除任务
 */
const TodoItem = ({ todo, toggleComplete, deleteTodo }) => {
  return (
    // 任务完成边框绿色，未完成边框灰色
    <li
      className={`flex items-center p-3 rounded-lg border ${
        todo.completed ? 'border-green-200 bg-green-50' : 'border-gray-200'
      } transition-all duration-300`}
    >
      {/* 复选框表示任务完成状态：
      checked任务完成，框被选中
      onChange复选框变化触发toggleComplete函数，传入任务id切换任务状态 */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleComplete(todo.id)}
        className="w-5 h-5 accent-blue-500 cursor-pointer"
      />
      {/* 任务文本显示：
      任务完成，文本显示灰色，添加删除线
      任务未完成，文本显示深灰色 */}
      <span
        className={`ml-3 flex-1 ${
          todo.completed ? 'line-through text-gray-500' : 'text-gray-800'
        }`}
      >
        {todo.text}
      </span>
      {/* 删除按钮：点击触发deleteTodo函数，传递id删除任务。i按钮显示删除小图标 */}
      <button
        onClick={() => deleteTodo(todo.id)}
        className="text-gray-400 hover:text-red-500 transition-colors"
      >
        <i className="fa fa-trash-o"></i>
      </button>
    </li>
  );
};

export default TodoItem;