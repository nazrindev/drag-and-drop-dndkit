import "./task.css";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
export default function Task({ id, title }) {
  const { attributes, listeners, setNodeRef, transition, transform } =
    useSortable({ id });
  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="task"
      id={id}
      style={style}
    >
      <input type="checkbox" className="checkbox" />
      {title}
    </div>
  );
}
