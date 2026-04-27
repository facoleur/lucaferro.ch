export const prettyCodeOptions = {
  theme: {
    light: "light-plus",
    dark: "dark-plus",
  },
  defaultLang: "plaintext",
  keepBackground: false,
};

export const contentlayerPrettyCodeOptions = {
  ...prettyCodeOptions,
  onVisitLine(node) {
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }
  },
};
