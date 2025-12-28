import { useRef } from "react";
import Input from "./Input.jsx";
import Modal from "./Modal.jsx";
export default function NewProject({ onSave, onCancel }) {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();
  const modalRef = useRef();
  function handleSave() {
    const title = titleRef.current.value;
    const description = descriptionRef.current.value;
    const dueDate = dueDateRef.current.value;
    if (
      title.trim() == "" &&
      description.trim() == "" &&
      dueDate.trim() == ""
    ) {
      modalRef.current.show();
      return;
    }
    onSave({
      title: title,
      description: description,
      dueDate: dueDate,
    });
  }

  return (
    <>
      <Modal ref={modalRef} buttonLabel="Cancel">
        <h1 className="text-xl font-bold text-stone-700 my-4">
          Please Select Title , Description & Due date
        </h1>
        <p className="text-stone-600 mb-8">
          Oops you forgot to entered the Title , Description & Due date
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className=" flex items-center justify-end gap-4 my-4">
          <li>
            <button
              className="text-stone-800 hover:text-stone-950"
              onClick={onCancel}
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleSave}
              className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:text-stone-950"
            >
              save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" label="Title" ref={titleRef} />
          <Input label="Description" textarea ref={descriptionRef} />
          <Input type="date" label="Due Date" ref={dueDateRef} />
        </div>
      </div>
    </>
  );
}
