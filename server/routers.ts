import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { CATEGORY_META, CATEGORIES, getDailyFact, listFacts, refreshFacts } from "./facts";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),
  facts: router({
    categories: publicProcedure.query(() => CATEGORIES.map((id) => ({ id, ...CATEGORY_META[id] }))),
    list: publicProcedure.input((value: unknown) => {
      const input = (value || {}) as { category?: string; search?: string; limit?: number };
      return { category: input.category, search: input.search, limit: Math.min(Math.max(input.limit || 60, 1), 100) };
    }).query(({ input }) => listFacts(input)),
    daily: publicProcedure.query(() => getDailyFact()),
    refresh: publicProcedure.mutation(async () => ({ refreshed: await refreshFacts() })),
  }),
});

export type AppRouter = typeof appRouter;
