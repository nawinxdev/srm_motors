import { onRequestPost as __api_booking_ts_onRequestPost } from "N:\\Projects\\srm_motors\\functions\\api\\booking.ts"

export const routes = [
    {
      routePath: "/api/booking",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_booking_ts_onRequestPost],
    },
  ]