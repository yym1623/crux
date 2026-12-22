import { useMemo, useRef } from 'react';
import { View } from 'react-native'

// map api test
import * as Location from 'expo-location';
import { NaverMapView, NaverMapMarkerOverlay, type NaverMapViewRef, type ClusterMarkerProp } from '@mj-studio/react-native-naver-map';

// data
import gymData from '@/data/sumun.json';



export default function GymsScreen() {
  const mapRef = useRef<NaverMapViewRef>(null); 

  const clusterMarkers = useMemo<ClusterMarkerProp[]>(() => 
    Object.values(gymData) // 도
      .flatMap((cities) => Object.values(cities)) // 시
      .flat() // 암장
      .flatMap((gym) => {
        const { lat, lng } = gym.location;
        
        if(lat === null || lng === null) return []; // 좌표 없는곳 제외
      
        return [{
          identifier: gym.id,
          latitude: lat,
          longitude: lng,
          width: 32,
          height: 32
        }]
      })
   , []);
   
  // Cluster configuration
  const clusters = useMemo(() => [
    {
      width: 50,          // Width of cluster marker
      height: 50,         // Height of cluster marker
      markers: clusterMarkers,
      screenDistance: 40, // Screen distance criteria for clustering (pixels)
      minZoom: 5,         // Minimum zoom level for clustering
      maxZoom: 18,        // Maximum zoom level for clustering
      animate: true,      // Cluster expand/collapse animation
    }
  ], [clusterMarkers]);

  
  
  return (
    <View className="flex-1 bg-white">
      <NaverMapView
        ref={mapRef}
        // initialRegion={} // 렌더링 후 첫 위치
        onInitialized={async () => {
          const { granted } = await Location.requestForegroundPermissionsAsync();
          if (granted) mapRef.current?.setLocationTrackingMode("Follow");
        }}
        style={{ flex: 1 }} // 디자인
        locale="kr" // 다국어

        isShowLocationButton // 현 위치 버튼 활성화
        isScrollGesturesEnabled // 스크롤 및 두개 이상 손가락으로 지도 드래그하면 카메라가 따라간다 -> 모바일에 필요?>
        isShowIndoorLevelPicker // 실내지도 구역의 층 정보 표시 -> 상세표시 느낌?
        // onMapLoaded={() => console.log('Initial map data loaded')} // 처음 표시된 후 (mounted)
        // onMapRendered={({ isFullyRendered, isRenderingStable }) => {}} // 지도 이동 -> 렌더링 후 (updated)
        // onTapSymbol={({ caption, latitude, longitude }) => {}} // 지도에 표시된 장소 클릭하면 정보
        // onLongTapMap={({ latitude, longitude, x, y }) => {}} // 지도에 클릭을 길게하면 정보

        clusters={clusters}
      >
        {/* 오버레이 - 마커 */}
        {/* <NaverMapMarkerOverlay
          // zIndex={0} // 겹칠경우 우선순위
          isHidden={false} // 활성/비활성
          latitude={37.49642038507123} // 위도
          longitude={127.02834874391556} // 경도
          image={{ symbol: 'red' }} // marker 디자인
          // width={} // 너비
          // height={} // 높이
          onTap={() => console.log("click overlay")} // 클릭 이벤트
          // minZoom={10} // 최소값 정해서 그 이하는 안보이게
          // maxZoom={15} // 최대값 정해서 그 이상은 안보이게
        /> */}
      </NaverMapView>
    </View>
  )
}