import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ExternalBlob, Image } from "../backend";
import { useActor } from "./useActor";

export function useGetImages() {
  const { actor, isFetching } = useActor();
  return useQuery<Image[]>({
    queryKey: ["images"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getImages();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useAddImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      title,
      blob,
      uploader,
    }: {
      title: string;
      blob: ExternalBlob;
      uploader: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addImage(title, blob, uploader);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["images"] });
    },
  });
}

export function useDeleteImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteImage(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["images"] });
    },
  });
}
