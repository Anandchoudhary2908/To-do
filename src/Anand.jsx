import "./Anand.css";
import { useState } from "react";
import { Button, List, Input, DatePicker } from "antd";
import dayjs from "dayjs";

function Anand() {
  const [todotext, settodotext] = useState("");
  const [todos, settodos] = useState([]);
  const [editingId, seteditingId] = useState(null);
  const [editingText, seteditingText] = useState("");

  const handleAddTodo = () => {
    if (!todotext.trim()) return;
    const newtodo = {
      id: Date.now(),
      text: todotext,
      date: dayjs(), // Auto-set today's date
    };
    settodos([...todos, newtodo]);
    settodotext("");
  };

  const deleteTodo = (id) => {
    settodos(todos.filter((todo) => todo.id !== id));
  };

  const startEdit = (id, text) => {
    seteditingId(id);
    seteditingText(text);
  };

  const saveEdit = (id) => {
    settodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: editingText } : todo
      )
    );
    seteditingId(null);
    seteditingText("");
  };

  const updateTodoDate = (id, date) => {
    settodos(todos.map((todo) => (todo.id === id ? { ...todo, date } : todo)));
  };

  const clearTodos = () => {
    settodos([]);
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch("YOUR_BACKEND_URL", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(todos),
      });
      if (response.ok) {
        alert("Todos submitted successfully!");
        settodos([]);
      }
    } catch (error) {
      console.error("Error submitting todos:", error);
    }
  };

  return (
    <>
      <h1 style={{ marginLeft: 300 }}>My Todo App</h1>
      <Input
        type="text"
        value={todotext}
        onChange={(e) => settodotext(e.target.value)}
        onPressEnter={handleAddTodo}
        placeholder="Type a task..."
        style={{ width: 200, marginRight: 10, marginLeft: 300 }}
      />
      <Button
        style={{ marginRight: 10 }}
        type="primary"
        onClick={handleAddTodo}
      >
        Add Task
      </Button>
      <Button onClick={clearTodos} type="primary" danger>
        Clear All
      </Button>
      <List
        style={{
          marginTop: 20,
          backgroundColor: "white",
          marginLeft: 300,
          width: 600,
        }}
        bordered
        dataSource={todos}
        renderItem={(item) => (
          <List.Item
            key={item.id}
            actions={[
              <Button type="link" onClick={() => startEdit(item.id, item.text)}>
                Edit
              </Button>,
              <Button type="text" danger onClick={() => deleteTodo(item.id)}>
                Delete
              </Button>,
              <DatePicker
                value={item.date}
                onChange={(date) => updateTodoDate(item.id, date)}
              />,
            ]}
          >
            {editingId === item.id ? (
              <Input
                value={editingText}
                onChange={(e) => seteditingText(e.target.value)}
                onBlur={() => saveEdit(item.id)}
                autoFocus
              />
            ) : (
              <div
                style={{
                  width: 300,
                  wordWrap: "break-word",
                  overflow: "hidden",
                }}
              >
                {item.text}
              </div>
            )}
          </List.Item>
        )}
        footer={
          todos.length > 0 && (
            <div style={{ textAlign: "center" }}>
              <Button type="primary" size="large" onClick={handleSubmit}>
                Submit
              </Button>
            </div>
          )
        }
      />
    </>
  );
}

export default Anand;
