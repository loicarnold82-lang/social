import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";
import { title } from "process";
import type { Editor } from "@tiptap/react";
import { parentPort } from "worker_threads";

export default defineSchema({
  ...authTables,
  users: defineTable({
    name: v.optional(v.string()),
    image: v.optional(v.union(v.string(), v.any())),
    email: v.optional(v.union(v.string(), v.null())),
    emailVerificationTime: v.optional(v.union(v.number(), v.null())),
    phone: v.optional(v.union(v.string(), v.null())),
    phoneVerificationTime: v.optional(v.union(v.number(), v.null())),
    isAnonymous: v.optional(v.union(v.boolean(), v.null())),
    // Custom field.
    favoriteColor: v.optional(v.union(v.string(), v.null())),
    bana_image: v.optional(v.union(v.string(), v.null())),
  })
    .index("email", ["email"])
    .index("phone", ["phone"]),

  posts: defineTable({
    user_id: v.id("users"),
    community_id: v.optional(v.id("communties")),
    schoolId: v.optional(v.id("schools")),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    main_content: v.union(v.string(), v.any()),
    content_type: v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES"),
    ),
  })
    .index("user_id", ["user_id"])
    .index("community_id", ["community_id"]),
  comments: defineTable({
    user_id: v.id("users"),
    community_id: v.optional(v.id("communties")),
    schoolId: v.optional(v.id("schools")),
    main_content: v.union(v.string(), v.any()),
    likes: v.array(v.id("users")),
    parentPort: v.id("posts"),
    content_type: v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES"),
    ),
  })
    .index("user_id", ["user_id"])
    .index("parentPort", ["parentPort"]),
  replies: defineTable({
    user_id: v.id("users"),
    community_id: v.optional(v.id("communties")),
    schoolId: v.optional(v.id("schools")),
    main_content: v.union(v.string(), v.any()),
    likes: v.array(v.id("users")),
    parentComment: v.id("comments"),
    content_type: v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES"),
    ),
  })
    .index("user_id", ["user_id"])
    .index("community_id", ["community_id"]),
  communties: defineTable({
    creator_id: v.id("users"),
    banner_image: v.optional(v.string()),
    schoolId: v.optional(v.id("schools")),
    followers: v.optional(v.array(v.id("users"))),
    admins: v.optional(v.array(v.id("users"))),
  }),

  shopes: defineTable({
    creator_id: v.id("users"),
    banner_image: v.optional(v.string()),
    followers: v.optional(v.array(v.id("users"))),
    admins: v.optional(v.array(v.id("users"))),
  }),
  friend_requests: defineTable({
    sender: v.id("users"),
    receiver: v.id("users"),
  })
    .index("by_receiver", ["receiver"])
    .index("by_receiver_sender", ["receiver", "sender"]),
  contacts: defineTable({
    user1: v.id("users"),
    user2: v.id("users"),
    conversationId: v.id("conversations"),
  })
    .index("by_user1", ["user1"])
    .index("by_user2", ["user2"])
    .index("by_conversationId", ["conversationId"]),
  conversations: defineTable({
    name: v.optional(v.string()),
    isGroup: v.boolean(),
    lastMessage: v.optional(v.id("messages")),
  }),
  conversation_members: defineTable({
    memberId: v.id("users"),
    conversationId: v.id("conversations"),
    lastSeenMessage: v.optional(v.id("messages")),
  })
    .index("by_memberId", ["memberId"])
    .index("by_conversationId", ["conversationId"])
    .index("by_memberId_conversationId", ["memberId", "conversationId"]),
  messages: defineTable({
    senderId: v.id("users"),
    conversationId: v.id("conversations"),
    type: v.union(
      v.literal("CODE"),
      v.literal("LATEX"),
      v.literal("TEXT"),
      v.literal("IMAGES"),
    ),
    content: v.union(v.string(), v.any()),
  }).index("by_conversationId", ["conversationId"]),
});
