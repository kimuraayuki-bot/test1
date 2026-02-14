export const ACTIVE_SUBSCRIPTION_STATUSES = ["trialing", "active"] as const;

export function isActiveSubscription(status: string | null | undefined) {
  return !!status && ACTIVE_SUBSCRIPTION_STATUSES.includes(status as (typeof ACTIVE_SUBSCRIPTION_STATUSES)[number]);
}

