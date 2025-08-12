import { contentType } from '~/types/content.type'

export const IMAGE = {
  bannerLogo: getGlobalStaticImagesPath('banner-logo.png'),
  background: getGlobalStaticImagesPath('main-background.png'),
  header: getGlobalStaticImagesPath('home-header.png'),
  logo: getGlobalStaticImagesPath('logo.svg'),
  thumbnail: {
    // [contentType.RESEARCH]: getGlobalStaticImagesPath('thumbnail/research.png'),
    // // [contentType.NOTICE]: getGlobalStaticImagesPath(`thumbnail/notice.png`),
    // [contentType.BLOG]: getGlobalStaticImagesPath('thumbnail/blog.png'),
    // [contentType.EVENT]: getGlobalStaticImagesPath('thumbnail/event.png'),
    // ecosystem: getGlobalStaticImagesPath('thumbnail/ecosystem.png'),
    // person: getGlobalStaticImagesPath('thumbnail/person.png'),
    [contentType.RESEARCH]: getGlobalStaticImagesPath('research-default-image.png'),
    [contentType.NOTICE]: getGlobalStaticImagesPath('notice-default-image.png'),
    [contentType.BLOG]: getGlobalStaticImagesPath('blog-default-image.png'),
    [contentType.EVENT]: getGlobalStaticImagesPath('event-default-image.png'),
    ecosystem: getGlobalStaticImagesPath('ecosystem-default-image.png'),
    person: getGlobalStaticImagesPath('person-default-image.png'),
  },
  onlyLogo: getGlobalStaticImagesPath('only-logo.png')
}