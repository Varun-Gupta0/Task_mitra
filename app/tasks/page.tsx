import { PageContainer } from "@/components/PageContainer";
import { TaskFeedClient } from "@/components/TaskFeedClient";
import { getTasks } from "@/lib/tasks";

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ empty?: string }>;
}) {
  const { empty } = await searchParams;
  const allTasks = getTasks();
  const tasks = empty === "1" ? [] : allTasks;

  return (
    <PageContainer>
      <TaskFeedClient tasks={tasks} />
    </PageContainer>
  );
}
