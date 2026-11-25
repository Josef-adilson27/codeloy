import CompletedProjectsList from "./CompletedProjectsList";
import { MyPersonalProjects } from "./MyPersonalProjects";

const CompletedProjectsContainer = () => {
  return (
    <div className="space-y-5">
      <CompletedProjectsList />
      <MyPersonalProjects />
    </div>
  );
};

export default CompletedProjectsContainer;
