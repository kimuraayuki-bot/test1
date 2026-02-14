import Stripe from "stripe";
import { requiredEnv } from "@/lib/env";

export function getStripeClient() {
  return new Stripe(requiredEnv("STRIPE_SECRET_KEY"), {
    apiVersion: "2026-01-28.clover",
  });
}

