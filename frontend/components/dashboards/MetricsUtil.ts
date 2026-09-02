// utils/ProjectMetricsCalculator.ts

import { Project } from "@/app/types";


export class MetricsUtil {
  private project: Project | null;

  constructor(project: Project | null) {
    this.project = project;
  }

  private get team() {
    return this.project?.participants || [];
  }

  private get prs() {
    return this.project?.prsMerged || [];
  }

  private get tasks() {
    return this.project?.tasks || [];
  }

  get developers() {
    return this.team.filter((m) => m.role === "developer");
  }

  get mentors() {
    return this.team.filter((m) => m.role === "mentor");
  }

  get developersCount() {
    return this.developers.length;
  }

  get mentorsCount() {
    return this.mentors.length;
  }

  get completedTasks() {
    return this.tasks.filter((t) => t.status === "completed").length;
  }

  get inProgressTasks() {
    return this.tasks.filter((t) => t.status === "in_progress").length;
  }

  get reviewTasks() {
    return this.tasks.filter((t) => t.status === "review").length;
  }

  get mergedPRs() {
    return this.prs.filter((p) => p.status === "merged").length;
  }

  get openPRs() {
    return this.prs.filter((p) => p.status === "open").length;
  }

  get totalTasks() {
    return this.tasks.length;
  }

  get progress() {
    return this.totalTasks > 0 ? (this.completedTasks / this.totalTasks) * 100 : 0;
  }

  getAll() {
    return {
      developers: this.developers,
      mentors: this.mentors,
      developersCount: this.developersCount,
      mentorsCount: this.mentorsCount,
      completedTasks: this.completedTasks,
      inProgressTasks: this.inProgressTasks,
      reviewTasks: this.reviewTasks,
      mergedPRs: this.mergedPRs,
      openPRs: this.openPRs,
      totalTasks: this.totalTasks,
      progress: this.progress,
    };
  }
}