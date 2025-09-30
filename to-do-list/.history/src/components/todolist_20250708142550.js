import React from 'react';
import TodoItem from './todoitem';
/**
 * 一个待办事项列表，提供任务的计数、显示任务以及处理任务
 * @param {Array} todos - 待办事项数组，每个元素是一个对象，包含id、text、completed属性
 * @param {Function} toggleComplete - 切换任务完成状态的回调函数
 * @param {Function} deleteTodo - 删除任务的回调函数
 */
const TodoList = ({ todos, toggleComplete, deleteTodo }) => {
  // filter遍历todos数组，筛选出已完成的任务数量
  const completedCount = todos.filter(todo => todo.completed).length;
  // 未完成的任务数量
  const activeCount = todos.length - completedCount;

  // 内盒显示标题和任务计数，span组合行内元素
  // 没有任务？提示“暂无任务”：渲染任务列表
  // 任务列表：遍历todos数组，每个任务渲染一个TodoItem组件
  /**
   * key：每个任务唯一的key
   * todo:传递当前任务对象
   * toggleComplete:传递切换任务完成状态的回调函数
   * deleteTodo:传递删除任务的回调函数
   */
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">我的任务</h2>
        <span className="text-sm text-gray-500">
          {completedCount} 已完成, {activeCount} 未完成
        </span>
      </div>
      
      {todos.length === 0 ? (
        <p className="text-gray-500 italic text-center py-8">暂无任务</p>
      ) : (
        <ul className="space-y-3">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              toggleComplete={toggleComplete}
              deleteTodo={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
// 导出组件
export default TodoList;