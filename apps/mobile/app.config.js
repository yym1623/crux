export default {
  "expo": {
    "name": "crux",
    "slug": "crux",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icons/app-icon.png",
    "scheme": "crux",
    "userInterfaceStyle": "automatic",
    "ios": {
      "icon": "",
      "supportsTablet": false
    },
    "android": {
      "predictiveBackGestureEnabled": false,
      "package": "com.yyms.crux"
    },
    "web": {
      "output": "server",
      "favicon": ""
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#FFFFFF",
          "imageWidth": 210,
          "image": "./assets/images/splash-light.png",
          "dark": {
            "backgroundColor": "#121212",
            "imageWidth": 210,
            "image": "./assets/images/splash-dark.png"
          }
        }
      ],
      "expo-image",
      "expo-web-browser",
      [
        "@react-native-seoul/naver-login",
        { "urlScheme": "com.yyms.crux" }
      ],
      [
        "@react-native-seoul/kakao-login",
        { "kakaoAppKey": process.env.KAKAO_API_KEY }
      ],
      [ "@react-native-google-signin/google-signin" ],
      [
        "expo-build-properties",
        {
          "android": {
            "extraMavenRepos": [
              "https://devrepo.kakao.com/nexus/content/groups/public/",
              "https://repository.map.naver.com/archive/maven"
            ]
          }
        }
      ],
      "expo-secure-store",
      "expo-status-bar",
      [
        "@mj-studio/react-native-naver-map",
        { "client_id": process.env.NAVER_MAP_CLIENT_ID }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
