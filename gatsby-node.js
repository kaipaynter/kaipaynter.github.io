exports.onCreatePage = ({ page, actions }) => {
  const isHomePage = page.path === '/'
  const isNotFoundPage = ['/404', '/404/', '/404.html'].includes(page.path)

  if (!isHomePage && !isNotFoundPage) {
    actions.deletePage(page)
  }
}
