// hooks/useBounties.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { projectVoteApi } from "./project_votes_api";

import { VoteResponseDto } from "./types";
import {
  GetVotingProjectsParams,
  UpdateProjectVouteDto,
  VoteStats,
  VotingProject,
} from "./types/types";

export const useGetAllVotingProjects = (
  params: GetVotingProjectsParams = {},
) => {
  return useQuery({
    queryKey: ["votes", params],
    queryFn: () => projectVoteApi.getAllVotingProjects(params),
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });
};

export const useVoteStats = (options?: UseQueryOptions<VoteStats>) => {
  return useQuery<VoteStats>({
    queryKey: ["voting__projects", "stats"],
    queryFn: projectVoteApi.getStats,
    staleTime: 60 * 1000,
    ...options,
  });
};

// ============================================
// MUTATION HOOKS
// ============================================

export const useCreateVotingProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.createVotingProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
    },
  });
};

// export const useUpdateVote = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: projectVoteApi.updateVote,
//     onSuccess: () => {
//            queryClient.invalidateQueries({ queryKey: ["votes"] });
//       queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
//     },
//   });
// };

export const useCreateVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.createProjectVotes,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
    },
  });
};

export const useTakeProjectByTemlead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.takeProjectByTemlead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useLeaveProjectByTemlead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.leaveProjectByTemlead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useTakeProjectByInitator = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.takeProjectByInitator,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useLeaveProjectByInitator = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.leaveProjectByInitator,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useGiveVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.giveVote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useRemoveVote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectVoteApi.removeVote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};

export const useLaunchProjectFromVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.launchProjectFromVote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};
export const useRestoreProjectFromArchive = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.restoreProjectFromArchive,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["votes"] });
      queryClient.invalidateQueries({ queryKey: ["voting__projects"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
};
