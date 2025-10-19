import { ConvexError, v } from 'convex/values';
import { mutation, query } from './_generated/server';
import { getAuthUserId } from '@convex-dev/auth/server';


export const get = query({
  args: {},
  handler: async ctx => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const contacts1 = await ctx.db
      .query('contacts')
      .withIndex('by_user1', q => q.eq('user1', currentUserId))
      .collect();

    const contacts2 = await ctx.db
      .query('contacts')
      .withIndex('by_user2', q => q.eq('user2', currentUserId))
      .collect();

    const relatedContacts = contacts1.concat(contacts2);

    const contacts = await Promise.all(
      relatedContacts.map(async relatedContact => {
        const contact = await ctx.db.get(
          relatedContact.user1 === currentUserId
            ? relatedContact.user2
            : relatedContact.user1
        );

        if (!contact) throw new ConvexError('Contact not found');

        return contact;
      })
    );

    return contacts;
  },
});

export const createGroup = mutation({
  args: {
    name: v.string(),
    members: v.array(v.id('users')),
  },
  handler: async (ctx, args) => {
    const currentUserId = await getAuthUserId(ctx);
    if (!currentUserId) {
      throw new ConvexError("Not signed in");
    }
    const conversationId = await ctx.db.insert('conversations', {
      name: args.name,
      isGroup: true,
    });

    await Promise.all(
      [...args.members, currentUserId].map(async memberId =>
        ctx.db.insert('conversation_members', {
          conversationId,
          memberId,
        })
      )
    );
  },
});
