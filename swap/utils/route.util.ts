export const getRouteParam = (paramName: string) => {
  const route = useRoute()
  if (Array.isArray(route.params[paramName])) {
    return String(route.params[paramName][0])
  }
  return route.params[paramName] ? String(route.params[paramName]) : ''
}

export const getRouteQuery = (queryName: string) => {
  const route = useRoute()
  if (!route.query || !Object.keys(route.query).length || !route.query[queryName]) {
    return ''
  }
  if (Array.isArray(route.query[queryName])) {
    return String(route.query[queryName]?.[0] ?? '')
  }
  return route.query[queryName] ? String(route.query[queryName]) : ''
}