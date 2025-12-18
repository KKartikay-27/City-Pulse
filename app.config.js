// Use JS config to inject env vars
module.exports = {
  expo: {
    name: 'city-pulse',
    slug: 'city-pulse',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/images/icon.png',
    scheme: 'citypulse',
    userInterfaceStyle: 'automatic',
    ios: { supportsTablet: true },
    android: {
      adaptiveIcon: {
        backgroundColor: '#E6F4FE',
        foregroundImage: './assets/images/android-icon-foreground.png',
        backgroundImage: './assets/images/android-icon-background.png',
        monochromeImage: './assets/images/android-icon-monochrome.png',
      },
      edgeToEdgeEnabled: true,
      predictiveBackGestureEnabled: false,
    },
    web: {
      bundler: 'metro',
      port: 8081,
      devServer: {
        port: 8081,
        host: 'localhost',
        https: false
      },
      build: {
        babel: {
          include: ['@babel/plugin-proposal-export-namespace-from']
        }
      }
    },
    plugins: [
      'expo-router',
      [
        'expo-splash-screen',
        {
          image: './assets/images/splash-icon.png',
          imageWidth: 200,
          resizeMode: 'contain',
          backgroundColor: '#ffffff',
          dark: { backgroundColor: '#000000' },
        },
      ],
    ],
    experiments: { typedRoutes: true, reactCompiler: true },
    extra: {
      NEWS_API_KEY: process.env.NEWS_API_KEY || '',
    },
  },
};
