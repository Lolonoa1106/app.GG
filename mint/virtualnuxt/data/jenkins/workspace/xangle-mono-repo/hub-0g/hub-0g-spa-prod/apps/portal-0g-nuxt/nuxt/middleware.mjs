import validate from "/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/node_modules/.pnpm/nuxt@3.12.4_@types+node@18.19.1_eslint@8.57.1_rollup@4.35.0_sass@1.77.4_typescript@5.6.2_vite@6.0.10/node_modules/nuxt/dist/pages/runtime/validate.js";
import manifest_45route_45rule from "/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/node_modules/.pnpm/nuxt@3.12.4_@types+node@18.19.1_eslint@8.57.1_rollup@4.35.0_sass@1.77.4_typescript@5.6.2_vite@6.0.10/node_modules/nuxt/dist/app/middleware/manifest-route-rule.js";
export const globalMiddleware = [
  validate,
  manifest_45route_45rule
]
export const namedMiddleware = {
  featured: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/middleware/featured.ts")
}