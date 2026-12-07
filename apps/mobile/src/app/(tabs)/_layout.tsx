import { Tabs } from 'expo-router'
import { Image } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

// images
import cruxHeaderLogo from '#/assets/images/crux-header-logo-light.png'
import { House, MapPin, UserGroup, MessageCircle, User, Bell, Settings } from 'lucide-react-native';


export default function TabsLayout() {
  const insets = useSafeAreaInsets()

  
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerShadowVisible: false,

        tabBarActiveTintColor: '#111215',
        tabBarInactiveTintColor: '#8A8A95',

        headerTitleStyle: {
          fontWeight: 'bold',
        },
    
        sceneStyle: {
          backgroundColor: '#FFFFFF',
        },
    
        tabBarStyle: {
          position: 'absolute',
          bottom: insets.bottom,

          height: 68,
          paddingTop: 8,
          marginLeft: 8,
          marginRight: 8,
          paddingBottom: 8,

          backgroundColor: '#FFFFFF',
          borderRadius: 34,
          borderTopWidth: 0,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          lineHeight: 15,
          marginTop: 2,
        },

        headerRightContainerStyle: {
          paddingRight: 16,
        },
        headerRight: () => <Bell />,
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: '홈',
          headerTitle: () => (
            <Image
              source={cruxHeaderLogo}
              style={{ width: 90, height: 30 }}
              resizeMode="contain"
            />
          ), 
          tabBarIcon: ({size, color}) => (
            <House 
              size={size}
              color={color}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="gyms"
        options={{
          headerShown: false,
          title: '암장',
          tabBarIcon: ({size, color}) => (
            <MapPin
              size={size}
              color={color}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="meetups" 
        options={{ 
          title: '번개', 
          tabBarIcon: ({size, color}) => (
            <UserGroup 
              size={size}
              color={color}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="messages" 
        options={{ 
          title: '메시지', 
          tabBarIcon: ({size, color}) => (
            <MessageCircle
              size={size}
              color={color}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: '프로필', 
          tabBarIcon: ({size, color}) => (
            <User 
              size={size}
              color={color}
            />
          ),
          headerRight: () => <Settings />
        }}
      />
    </Tabs>
  )
}