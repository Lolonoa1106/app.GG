export default {
  "global-dialog-layout": () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/GlobalDialogLayout.vue").then(m => m.default || m),
  "circulating-supply": () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/circulating-supply/CirculatingSupply.vue").then(m => m.default || m),
  common: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/common.vue").then(m => m.default || m),
  content: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/content/content.vue").then(m => m.default || m),
  default: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/default.vue").then(m => m.default || m),
  faucet: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/faucet.vue").then(m => m.default || m),
  "faucet-swap": () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/faucetSwap.vue").then(m => m.default || m),
  featured: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/featured.vue").then(m => m.default || m),
  home: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/home.vue").then(m => m.default || m),
  "on-chain-analytics": () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/on-chain/analytics/Analytics.vue").then(m => m.default || m),
  scroll: () => import("/data/jenkins/workspace/xangle-mono-repo/hub-0g/hub-0g-spa-prod/apps/portal-0g-nuxt/layouts/scroll.vue").then(m => m.default || m)
}