import ProjectSideBar from "./components/ProjectSideBar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import { useState } from "react";
function App() {
  const [startNewProject, setStartNewProject] = useState({
    selectedProjectId: undefined,
    projects: [],
  });
  let content;
  if (startNewProject.selectedProjectId === null) {
    content = <NewProject onStartAddProject={handleStartProject} />;
  } else {
    content = <NoProjectSelected onStartAddProject={handleStartProject} />;
  }
  function handleStartProject() {
    setStartNewProject((prevState) => {
      return {
        ...prevState,
        selectedProjectId: null,
      };
    });
  }
  return (
    <>
      <main className="h-screen my-8 flex gap-8">
        <ProjectSideBar />
        {content}
      </main>
    </>
  );
}

export default App;
