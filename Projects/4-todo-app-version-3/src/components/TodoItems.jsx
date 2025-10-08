import TodoItem from "./TodoItem";
import styles from './TodoItems.module.css';

const TodoItems = ({ todoItems,onDelete }) => {
  return (
    <div className={styles.todoContainer}>
      {todoItems.map((item, index) => (
        <TodoItem 
          key={index} 
          todoDate={item.dueDate} 
          todoName={item.name} 
          onDelete={()=>onDelete(index)}
        />
      ))}
    </div>
  );
};

export default TodoItems;
