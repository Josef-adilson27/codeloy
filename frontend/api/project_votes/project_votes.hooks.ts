// hooks/useBounties.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { projectVoteApi } from "./project_votes_api";
import { CreateProjectVouteDto } from "./dto/create-vote.dto";
import { UpdateProjectVouteDto } from "./dto/update-vote.dto";
import { PickProjectVouteDto } from "./dto/pick-vote.dto";
import { VoteResponseDto } from "./types";


export const useBounties = (options?: UseQueryOptions<VoteResponseDto>) => {
  return useQuery<VoteResponseDto>({
    queryKey: ["bounties", "all"],
    queryFn: () => projectVoteApi.getAllBounties(),
    staleTime: 30 * 1000,
    ...options,
  });
};

export const useCreateBounty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProjectVouteDto) =>
      projectVoteApi.createBounty(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["bounties", "all"],
      });
    },
  });
};

export const useUpdateBounty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateProjectVouteDto }) =>
      projectVoteApi.updateBounty(id, data),

    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ["bounties", "all"],
      });
      queryClient.invalidateQueries({
        queryKey: ["bounties", "detail", id],
      });
    },
  });
};

export const useDeleteBounty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => projectVoteApi.deleteBounty(id),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["bounties", "all"],
      });
    },
  });
};

export const useVoteBounty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => projectVoteApi.voteBounty(id),

    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["bounties", "all"],
      });
      queryClient.invalidateQueries({
        queryKey: ["bounties", "detail", id],
      });
    },
  });
};

export const usePickBounty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PickProjectVouteDto }) =>
      projectVoteApi.pickBounty(id, data),

    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ["bounties", "all"],
      });
      queryClient.invalidateQueries({
        queryKey: ["bounties", "detail", id],
      });
    },
  });
};
