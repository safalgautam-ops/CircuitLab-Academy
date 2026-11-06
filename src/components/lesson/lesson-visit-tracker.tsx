"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { recordLessonOpened } from "@/server/learning/actions";

/**
 * Records a lesson visit after the page is shown (not during rendering or
 * prefetching). This marks "Learning" only; it never implies mastery.
 */
export function LessonVisitTracker({ lessonId, initialStatus }: { lessonId: string; initialStatus: string }) {
  const router = useRouter();
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void recordLessonOpened({ lessonId }).then((result) => {
      if (result && result.status !== initialStatus) router.refresh();
    });
  }, [lessonId, initialStatus, router]);

  return null;
}
