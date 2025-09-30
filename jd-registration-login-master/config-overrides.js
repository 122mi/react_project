// 3. 在项目根目录创建文件config-overrides.js(用于覆盖脚手架默认配置)
const {
  override,
  fixBabelImports,
  addPostcssPlugins,
} = require("customize-cra");

module.exports = override(
  // antd按需加载
  fixBabelImports("import", {
    libraryName: "antd-mobile",
    style: "css",
  }),
  // rem适配. 将px改为rem ，与fixed的适配配合使用  
    // 方式一：
    // addPostcssPlugins([require("postcss-px2rem")({ remUnit:100})])
//   方式二：
  addPostcssPlugins([require("postcss-px2rem")({ remUnit: 37.5 })])
);
