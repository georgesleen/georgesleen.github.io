// Draft projects (`draft: true` in frontmatter) are not written to dist.
module.exports = {
    eleventyComputed: {
        permalink: (data) => (data.draft ? false : data.permalink),
    },
};
