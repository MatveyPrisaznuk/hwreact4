// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import "./App.css";
import { Component } from "react";
import task from "./task.json";
import TaskList from "./components/TaskList";

class App extends Component {
  state = {
    tasks: task,
  };

  deleteTask = (id) => {
    this.setState((prev) => ({
      tasks: prev.tasks.filter((task) => task.id !== id),
    }));
  };

  render() {
    const { tasks } = this.state;
    return <TaskList data={tasks} deleteTask={this.deleteTask} />;
  }
}

export default App;
