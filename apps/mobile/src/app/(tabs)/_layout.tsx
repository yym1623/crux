import { Tabs } from 'expo-router'
import { Image } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

// images
import cruxHeaderLogo from '@/assets/images/crux-header-logo-light.png'
import { House, MapPin, UserGroup, MessageCircle, User, Bell, Settings } from 'lucide-react-native';

export default function TabsLayout() {
  const insets = useSafeAreaInsets()

  
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerShadowVisible: false,
        headerTitleAlign: 'left',

        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 23
        },

        
        // headerRightContainerStyle: {
        //   paddingRight: 16,
        // },

        // headerRight: () => (
        //   <Bell
        //     size={28}
        //     color="#111215"
        //     strokeWidth={2}
        //     style={{
        //       transform: [{ translateY: 1 }],
        //     }}
        //   />
        // ),
    
        sceneStyle: {
          backgroundColor: '#FFFFFF',
        },
    
        tabBarStyle: {
          position: 'absolute',
          bottom: (insets.bottom, 20),

          height: 70,
          paddingTop: 8,
          marginLeft: 20,
          marginRight: 20,
          paddingBottom: 8,
          paddingHorizontal: 4, // 간격

          backgroundColor: '#FFFFFF',
          borderRadius: 32,
          borderTopWidth: 0,

          // iOS 그림자
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.12,
          shadowRadius: 12,

          // Android 그림자
          elevation: 8,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '500',
          lineHeight: 15,
        },

        tabBarActiveTintColor: '#111215',
        tabBarInactiveTintColor: '#8A8A95',
        tabBarActiveBackgroundColor: '#F0F0F3',
        tabBarInactiveBackgroundColor: 'transparent',

        tabBarItemStyle: {
          borderRadius: 28,
          overflow: 'hidden',
        },
      }}
    >
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: '홈',
          headerTitle: () => (
            <Image
              source={cruxHeaderLogo}
              style={{ width: 95, height: 33 }}
              resizeMode="contain"
            />
          ), 
          tabBarIcon: ({size, color, focused}) => (
            <House 
              size={size}
              color={color}
              fill={focused ? color : 'none'}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="gyms"
        options={{
          headerShown: false,
          title: '암장',
          tabBarIcon: ({size, color, focused}) => (
            <MapPin
              size={size}
              color={color}
              fill={focused ? color : 'none'}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="meetups" 
        options={{ 
          title: '번개', 
          tabBarIcon: ({size, color, focused}) => (
            <UserGroup 
              size={size}
              color={color}
              fill={focused ? color : 'none'}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="messages" 
        options={{ 
          title: '메시지', 
          tabBarIcon: ({size, color,focused}) => (
            <MessageCircle
              size={size}
              color={color}
              fill={focused ? color : 'none'}
            />
          ) 
        }} 
      />

      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: '프로필', 
          tabBarIcon: ({size, color, focused}) => (
            <User 
              size={size}
              color={color}
              fill={focused ? color : 'none'}
            />
          ),
          // headerRight: () => <Settings />
        }}
      />
    </Tabs>
  )
}