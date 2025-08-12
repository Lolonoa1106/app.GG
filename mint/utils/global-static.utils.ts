const globalStaticPath = 'https://globalstatic.xangle.io'

export function getGlobalStaticImagesPath(fileName:string) {
  return `${globalStaticPath}/hub/0g/${fileName}`
}

export function getGlobalStaticJsonPath(fileName:string) {
  return `${globalStaticPath}/hub/0g/json/${fileName}`
}