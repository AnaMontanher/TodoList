import Container from "../componentes/container";
import TasksSummary from "../core-components/tasks-summary";
import TasksList from "../core-components/tasks-list";

export default function PageHome() {
  return (
    <Container as="article" className="space-y-3">
      <header className="flex items-center justify-between">
        <TasksSummary />
      </header>
      <TasksList />
    </Container>
  );
}
