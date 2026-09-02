import { UserLevel, UserRole } from "../auth/types";

export type UserPosition =
  // ============================================
  // РАЗРАБОТЧИКИ (технические роли)
  // ============================================
  | "FRONTEND_DEVELOPER"
  | "BACKEND_DEVELOPER"
  | "FULLSTACK_DEVELOPER"
  | "MOBILE_DEVELOPER"
  | "DEVOPS_ENGINEER"
  | "QA_ENGINEER"
  | "SECURITY_ENGINEER"

  // ============================================
  // ДИЗАЙНЕРЫ
  // ============================================
  | "UI_UX_DESIGNER"
  | "GRAPHIC_DESIGNER"
  | "PRODUCT_DESIGNER"

  // ============================================
  // ДАННЫЕ И АНАЛИТИКА
  // ============================================
  | "DATA_ANALYST"
  | "DATA_SCIENTIST"
  | "DATA_ENGINEER"

  // ============================================
  // УПРАВЛЕНИЕ
  // ============================================
  | "PROJECT_MANAGER"
  | "PRODUCT_OWNER"
  | "SCRUM_MASTER"
  | "TEAM_LEAD"
  | "TECH_LEAD"

  // ============================================
  // МЕНТОРСТВО
  // ============================================
  | "MENTOR"
  | "TECH_MENTOR"

  // ============================================
  // АНАЛИТИКА И ТРЕБОВАНИЯ
  // ============================================
  | "BUSINESS_ANALYST"
  | "SYSTEMS_ANALYST"

  // ============================================
  // ДОКУМЕНТАЦИЯ И КОНТЕНТ
  // ============================================
  | "TECHNICAL_WRITER"
  | "CONTENT_MANAGER"

  // ============================================
  // МАРКЕТИНГ
  // ============================================
  | "MARKETING_SPECIALIST"
  | "SEO_SPECIALIST"

  // ============================================
  // ПОДДЕРЖКА
  // ============================================
  | "SUPPORT_ENGINEER"
  | "CUSTOMER_SUCCESS";

export type CreateInvitation = {
  receiverId: string;
  projectId: string;
  position: UserPosition;
  level: UserLevel;
};

export type InvitationResponse = {
  id:string;
  senderId: string;
  receiverId: string;
  projectId: string;
  message: string | null;
  status: JoinRequestStatus;
  sender: {
    id: string;
    avatar: string;
    name: string;
    role: string;
  };
  receiver: {
    id: string;
    avatar: string;
    name: string;
    role: string;
  };
  project: {
    id: string;
    name: string;
  };
}

type JoinRequestStatus = "PENDING" | "ACCEPTED" | "REJECTED" | "CANCELLED";
