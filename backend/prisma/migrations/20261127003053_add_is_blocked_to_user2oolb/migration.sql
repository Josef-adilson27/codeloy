-- CreateEnum
CREATE TYPE "CommandChatInviteStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED');

-- CreateEnum
CREATE TYPE "CommandChatMemberRole" AS ENUM ('TEAMLEAD', 'MEMBER');

-- CreateTable
CREATE TABLE "command_chat_groups" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "teamleadId" TEXT NOT NULL,
    "projectId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "command_chat_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "command_chat_members" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" "CommandChatMemberRole" NOT NULL DEFAULT 'MEMBER',
    "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "command_chat_members_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "command_chat_invitations" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "senderId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,
    "status" "CommandChatInviteStatus" NOT NULL DEFAULT 'PENDING',
    "notificationId" TEXT,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "respondedAt" TIMESTAMP(3),

    CONSTRAINT "command_chat_invitations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "command_chat_messages" (
    "id" TEXT NOT NULL,
    "groupId" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "text" TEXT,
    "imageUrl" TEXT,
    "imagePublicId" TEXT,
    "type" "ProjectMessageType" NOT NULL DEFAULT 'TEXT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "replyToId" TEXT,
    "isPinned" BOOLEAN NOT NULL DEFAULT false,
    "pinnedAt" TIMESTAMP(3),
    "pinnedBy" TEXT,
    "fileUrl" TEXT,
    "filePublicId" TEXT,
    "fileName" TEXT,
    "fileSize" INTEGER,
    "fileMimeType" TEXT,

    CONSTRAINT "command_chat_messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "command_chat_reactions" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "emoji" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "command_chat_reactions_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "command_chat_groups_teamleadId_idx" ON "command_chat_groups"("teamleadId");

-- CreateIndex
CREATE INDEX "command_chat_groups_projectId_idx" ON "command_chat_groups"("projectId");

-- CreateIndex
CREATE INDEX "command_chat_members_userId_idx" ON "command_chat_members"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "command_chat_members_groupId_userId_key" ON "command_chat_members"("groupId", "userId");

-- CreateIndex
CREATE INDEX "command_chat_invitations_receiverId_status_idx" ON "command_chat_invitations"("receiverId", "status");

-- CreateIndex
CREATE INDEX "command_chat_invitations_groupId_status_idx" ON "command_chat_invitations"("groupId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "command_chat_invitations_groupId_receiverId_key" ON "command_chat_invitations"("groupId", "receiverId");

-- CreateIndex
CREATE INDEX "command_chat_messages_groupId_isPinned_idx" ON "command_chat_messages"("groupId", "isPinned");

-- CreateIndex
CREATE INDEX "command_chat_messages_groupId_createdAt_idx" ON "command_chat_messages"("groupId", "createdAt");

-- CreateIndex
CREATE INDEX "command_chat_reactions_messageId_idx" ON "command_chat_reactions"("messageId");

-- CreateIndex
CREATE UNIQUE INDEX "command_chat_reactions_messageId_userId_emoji_key" ON "command_chat_reactions"("messageId", "userId", "emoji");

-- AddForeignKey
ALTER TABLE "command_chat_groups" ADD CONSTRAINT "command_chat_groups_teamleadId_fkey" FOREIGN KEY ("teamleadId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_members" ADD CONSTRAINT "command_chat_members_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "command_chat_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_members" ADD CONSTRAINT "command_chat_members_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_invitations" ADD CONSTRAINT "command_chat_invitations_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "command_chat_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_invitations" ADD CONSTRAINT "command_chat_invitations_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_invitations" ADD CONSTRAINT "command_chat_invitations_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_messages" ADD CONSTRAINT "command_chat_messages_groupId_fkey" FOREIGN KEY ("groupId") REFERENCES "command_chat_groups"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_messages" ADD CONSTRAINT "command_chat_messages_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_messages" ADD CONSTRAINT "command_chat_messages_replyToId_fkey" FOREIGN KEY ("replyToId") REFERENCES "command_chat_messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_reactions" ADD CONSTRAINT "command_chat_reactions_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "command_chat_messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "command_chat_reactions" ADD CONSTRAINT "command_chat_reactions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
