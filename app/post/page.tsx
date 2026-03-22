import { PageContainer } from "@/components/PageContainer";
import { PostTaskForm } from "@/components/PostTaskForm";

export default function PostPage() {
  return (
    <PageContainer>
      <div className="mx-auto max-w-xl">
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          Post a task
        </h1>
        <p className="mt-2 text-neutral-600">
          Share what you need — this form is UI-only for the prototype.
        </p>
        <div className="mt-8">
          <PostTaskForm />
        </div>
      </div>
    </PageContainer>
  );
}
