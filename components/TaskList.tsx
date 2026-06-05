"use client";

import { Task } from "../types/task";
import TaskItem from "./TaskItem";

import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";

interface Props {
  tasks: Task[];

  deleteTask: (id: number) => void;

  toggleTask: (id: number) => void;

  handleDragEnd: (
    result: DropResult
  ) => void;

  t: {
    noTasks: string;

    delete: string;
    complete: string;
    cancel: string;

    high: string;
    medium: string;
    low: string;

    work: string;
    study: string;
    personal: string;
  };
}

const TaskList = ({
  tasks,
  deleteTask,
  toggleTask,
  handleDragEnd,
  t,
}: Props) => {

  if (tasks.length === 0) {
    return (
      <div className="empty">
        {t.noTasks}
      </div>
    );
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>

      <Droppable droppableId="tasks">

        {(provided) => (

          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
          >

            {tasks.map((task, index) => (

              <Draggable
                key={task.id.toString()}
                draggableId={task.id.toString()}
                index={index}
              >

                {(provided) => (

                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >

                    <TaskItem
                      task={task}
                      deleteTask={deleteTask}
                      toggleTask={toggleTask}
                      t={t}
                    />

                  </div>

                )}

              </Draggable>

            ))}

            {provided.placeholder}

          </div>

        )}

      </Droppable>

    </DragDropContext>
  );
};

export default TaskList;