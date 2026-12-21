export default {
  layout: "project.njk",
  eleventyComputed: {
    permalink: data => data.draft ? false :
      data.page.filePathStem.startsWith("/projects/phases-2026/")
        ? data.page.filePathStem.replace(/\/index$/, "/")
        : `/projects/${data.page.filePathStem.split("/").at(-2)}/`
  }
};
