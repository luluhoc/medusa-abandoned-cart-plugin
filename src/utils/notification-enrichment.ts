import type { MedusaContainer } from "@medusajs/framework/types"

/** Optional host hook, resolved in the commerce workflow scope before sending. */
export const ABANDONED_CART_NOTIFICATION_ENRICHER = "abandonedCartNotificationEnricher"
export const ABANDONED_CART_RECOVERY_RESOLVER = "abandonedCartRecoveryResolver"
export const ABANDONED_CART_DEFERRED = "abandoned_cart_deferred"

export type AbandonedCartNotificationPayload = {
  to: string
  channel: string
  template: string
  data: Record<string, unknown>
  idempotency_key?: string
}

/** Return null to close the record; throw with the deferred code to retry later. */
export type AbandonedCartNotificationEnricher = (
  payload: AbandonedCartNotificationPayload,
  container: MedusaContainer
) => Promise<AbandonedCartNotificationPayload | null>

export type AbandonedCartRecoveryVisitInput = {
  record: Record<string, any>
  requestedCode?: string | null
}

export type AbandonedCartRecoveryVisitResult = {
  cart_id: string
  completed: boolean
  [key: string]: unknown
}

/** Optional host hook on `GET /store/abandoned-carts/:token` (e.g. auto-apply offer & checkout readiness). */
export type AbandonedCartRecoveryResolver = (
  container: MedusaContainer,
  input: AbandonedCartRecoveryVisitInput
) => Promise<AbandonedCartRecoveryVisitResult | null>
