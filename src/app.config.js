export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/episodes/index',
    'pages/about/index',
    'pages/player/index'
  ],
  tabBar: {
    custom: true,
    list: [
      { pagePath: 'pages/home/index' },
      { pagePath: 'pages/episodes/index' },
      { pagePath: 'pages/about/index' }
    ]
  },
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#fdf8f5',
    navigationBarTitleText: 'Hearthside',
    navigationBarTextStyle: 'black'
  }
})
