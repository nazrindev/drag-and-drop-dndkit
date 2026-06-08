import React from "react";
import "./column.css";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import Task from "../Task/task";
export default function Column({ tasks }) {
  return (
    <div className="column">
      <h2>Column</h2>
      <SortableContext
        items={tasks.map((task) => task.id)}
        strategy={verticalListSortingStrategy}
      >
        <div className="tasks">
          {tasks.map((task) => (
            <Task id={task.id} title={task.title} key={task.id} />
          ))}
        </div>
      </SortableContext>
    </div>
  );
}
