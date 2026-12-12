// hooks/useBounties.ts
import {
  useQuery,
  useMutation,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";
import { projectVoteApi } from "./project_votes_api";
import { GetVotingProjectsParams, VoteStats } from "./types";
import { projectVoteKeys } from "../react-query-keys";



export const useGetAllVotingProjects = (
  params: GetVotingProjectsParams = {},
) => {
  return useQuery({
    queryKey: projectVoteKeys.list(params),
    queryFn: () => projectVoteApi.getAllVotingProjects(params),
    staleTime: 30 * 1000,
    placeholderData: (prev) => prev,
  });
};

export const useGetVotingProjectById = (id: string) => {
  return useQuery({
    queryKey: projectVoteKeys.detail(id),
    queryFn: () => projectVoteApi.getVotingProjectById(id),
    enabled: Boolean(id),
    staleTime: 30 * 1000,
  });
};

export const useVoteStats = (options?: UseQueryOptions<VoteStats>) => {
  return useQuery<VoteStats>({
    queryKey: projectVoteKeys.stats(),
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
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
    },
  });
};

export const useUpdateVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.updateVote,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
    },
  });
};

export const useDeleteVotingProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.deleteVotingProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useCreateVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.createProjectVotes,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
    },
  });
};

export const useTakeProjectByTemlead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.takeProjectByTemlead,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useLeaveProjectByTemlead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.leaveProjectByTemlead,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useTakeProjectByInitator = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.takeProjectByInitator,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useLeaveProjectByInitator = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.leaveProjectByInitator,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useGiveVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.giveVote,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useRemoveVote = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: projectVoteApi.removeVote,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useLaunchProjectFromVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.launchProjectFromVote,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.votingProjectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};

export const useRestoreProjectFromArchive = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: projectVoteApi.restoreProjectFromArchive,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.all() });
      queryClient.invalidateQueries({
        queryKey: projectVoteKeys.detail(variables.projectId),
      });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.projects() });
      queryClient.invalidateQueries({ queryKey: projectVoteKeys.legacyStats() });
    },
  });
};