"use client";

import Link from "next/link";
import { useId, useState, useSyncExternalStore, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, CircleDashed, ClipboardCheck, Lock, XCircle } from "lucide-react";
import type { PublicQuestion } from "@/domain/learning/public-question";
import { submitAssessment, type SubmitAssessmentResult } from "@/server/learning/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Answer = string | string[] | number;

const subscribeNoop = () => () => {};

type Props = {
  assessment: { id: string; title: string; passingPercent: number; questions: PublicQuestion[] };
  signedIn: boolean;
  signInHref: string;
};

export function CheckpointForm({ assessment, signedIn, signInHref }: Props) {
  const id = useId();
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [result, setResult] = useState<SubmitAssessmentResult | null>(null);
  const [pending, startTransition] = useTransition();
  // Controls stay disabled until hydration so early clicks are not silently lost.
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);

  const feedbackFor = (questionId: string) =>
    result?.ok ? result.feedback.find((f) => f.questionId === questionId) : undefined;

  function normalisedAnswers(): Record<string, Answer> {
    const out: Record<string, Answer> = {};
    for (const q of assessment.questions) {
      const value = answers[q.id];
      if (value === undefined) continue;
      if (q.type === "numeric") {
        const n = Number(String(value).trim().replace(",", "."));
        if (String(value).trim() !== "" && Number.isFinite(n)) out[q.id] = n;
      } else {
        out[q.id] = value;
      }
    }
    return out;
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(async () => {
      const response = await submitAssessment({ assessmentId: assessment.id, answers: normalisedAnswers() });
      setResult(response);
      if (response.ok) router.refresh();
    });
  }

  function reset() {
    setResult(null);
    setAnswers({});
  }

  const locked = !hydrated || pending || (result?.ok ?? false);
  const answeredCount = assessment.questions.filter((q) => {
    const v = answers[q.id];
    return Array.isArray(v) ? v.length > 0 : v !== undefined && String(v).trim() !== "";
  }).length;

  return (
    <section aria-labelledby={`${id}-title`} className="surface-card overflow-hidden">
      <div className="flex flex-col gap-4 border-b bg-secondary/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white">
            <ClipboardCheck className="size-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight">{assessment.title}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Answer {assessment.questions.length} questions. Passing requires {assessment.passingPercent}% and marks this
              lesson as <strong className="font-medium text-foreground">Theory verified</strong>.
            </p>
          </div>
        </div>
        {signedIn && !result && (
          <p className="shrink-0 font-mono text-xs text-muted-foreground" aria-live="polite">
            {answeredCount} of {assessment.questions.length} answered
          </p>
        )}
      </div>

      {!signedIn && (
        <p className="mx-5 mt-5 flex items-start gap-2.5 rounded-lg border border-status-warning/40 bg-status-warning/10 p-3 text-sm sm:mx-6">
          <Lock className="mt-0.5 size-4 shrink-0 text-status-warning" aria-hidden="true" />
          <span>
            <Link href={signInHref} className="font-medium underline underline-offset-4">Sign in</Link> to submit this
            checkpoint and save your progress.
          </span>
        </p>
      )}

      <form onSubmit={onSubmit} className="flex flex-col gap-4 p-5 sm:p-6">
        {assessment.questions.map((q, index) => {
          const feedback = feedbackFor(q.id);
          return (
            <fieldset key={q.id} className="flex flex-col gap-3 rounded-xl border p-4 disabled:opacity-100" disabled={locked || !signedIn}>
              <legend className="float-left mb-1 flex w-full gap-3 font-medium leading-6">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted font-mono text-xs text-muted-foreground">
                  {index + 1}
                </span>
                <span><span className="sr-only">{index + 1}. </span>{q.prompt}</span>
              </legend>

              {q.type === "numeric" ? (
                <div className="flex max-w-xs items-center gap-2 pl-9">
                  <Input
                    id={`${id}-${q.id}`}
                    inputMode="decimal"
                    aria-label={`Answer in ${q.unit}`}
                    value={(answers[q.id] as string | undefined) ?? ""}
                    onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
                  />
                  <span className="text-sm font-medium" aria-hidden="true">{q.unit}</span>
                </div>
              ) : (
                <div className="flex flex-col gap-1.5 pl-9">
                  {q.options.map((option) => {
                    const multiple = q.type === "multiple-choice";
                    const current = answers[q.id];
                    const checked = multiple
                      ? Array.isArray(current) && current.includes(option.id)
                      : current === option.id;
                    return (
                      <label
                        key={option.id}
                        className={cn(
                          "flex cursor-pointer items-start gap-2.5 rounded-lg border px-3 py-2.5 text-sm transition-colors",
                          checked ? "border-brand-500 bg-brand-50" : "hover:bg-secondary/60",
                          (locked || !signedIn) && "cursor-default",
                        )}
                      >
                        <input
                          type={multiple ? "checkbox" : "radio"}
                          name={`${id}-${q.id}`}
                          value={option.id}
                          checked={checked}
                          onChange={(e) =>
                            setAnswers((a) => {
                              if (!multiple) return { ...a, [q.id]: option.id };
                              const prev = Array.isArray(a[q.id]) ? (a[q.id] as string[]) : [];
                              return {
                                ...a,
                                [q.id]: e.target.checked ? [...prev, option.id] : prev.filter((x) => x !== option.id),
                              };
                            })
                          }
                          className="mt-1 size-4 accent-primary"
                        />
                        {option.text}
                      </label>
                    );
                  })}
                </div>
              )}

              {feedback && (
                <div
                  className={cn(
                    "ml-9 flex gap-2 rounded-lg border p-3 text-sm",
                    feedback.correct
                      ? "border-status-verified/40 bg-status-verified/10"
                      : "border-status-error/40 bg-status-error/5",
                  )}
                >
                  {feedback.correct ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-verified" aria-hidden="true" />
                  ) : feedback.answered ? (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-status-error" aria-hidden="true" />
                  ) : (
                    <CircleDashed className="mt-0.5 size-4 shrink-0 text-status-error" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-medium">
                      {feedback.correct ? "Correct" : feedback.answered ? "Incorrect" : "Not answered"}
                    </p>
                    {feedback.correctAnswer && !feedback.correct && <p>Correct answer: {feedback.correctAnswer}</p>}
                    {feedback.explanation && <p className="mt-1 text-muted-foreground">{feedback.explanation}</p>}
                  </div>
                </div>
              )}
            </fieldset>
          );
        })}

        <div aria-live="polite" className="flex flex-col gap-3">
          {result && !result.ok && (
            <p role="alert" className="rounded-md border border-status-error/40 bg-status-error/5 p-3 text-sm">
              {result.reason === "unauthenticated"
                ? "Your session has ended. Sign in again to submit."
                : "The checkpoint could not be submitted. Reload the page and try again."}
            </p>
          )}
          {result?.ok && (
            <div
              className={cn(
                "flex items-start gap-3 rounded-xl border p-4",
                result.passed ? "border-status-verified/40 bg-status-verified/10" : "border-status-warning/40 bg-status-warning/10",
              )}
            >
              {result.passed ? (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-status-verified" aria-hidden="true" />
              ) : (
                <CircleDashed className="mt-0.5 size-5 shrink-0 text-status-warning" aria-hidden="true" />
              )}
              <div>
              <p className="font-semibold">
                {result.passed ? "Passed" : "Not passed yet"}: {result.score} of {result.maxScore} correct ({result.percent}%)
              </p>
              <p className="mt-1 text-sm">
                {result.passed
                  ? "Theory verified for this lesson. Explanations are shown above."
                  : `You need ${result.passingPercent}% to pass. Review the lesson, then try again — explanations are shown once you pass.`}
              </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Distinct keys: reusing one <button> and flipping its type during the
              click would make the browser submit the form a second time. */}
          {result?.ok ? (
            <Button key="retry" type="button" variant="outline" size="lg" onClick={reset}>
              Try again
            </Button>
          ) : (
            <Button key="submit" type="submit" size="lg" disabled={!hydrated || pending || !signedIn}>
              {pending ? "Checking…" : "Submit answers"}
            </Button>
          )}
        </div>
      </form>
    </section>
  );
}
