const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  // publicPath:process.env.NODE_ENV==="production"?"/web/":"/",
  publicPath:'./',
  pages:{
    index:{
      entry:"src/main.js",
      title:"就业职通网"
    }
  }
})
