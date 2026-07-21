import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/apiClient";
import type { Subject } from "@/types/subject";

async function fetchSubjects(): Promise<Subject[]> {
  const { data } = await apiClient.get<Subject[]>("/subjects/");
  return data;
}

/**
 * ViewModel hook: exposes popular/enrolled subjects to the View layer,
 * backed by TanStack Query caching and background refetching.
 */
export function useSubjects() {
  return useQuery({
    queryKey: ["subjects"],
    queryFn: fetchSubjects,
    staleTime: 5 * 60 * 1000,
  });
}
