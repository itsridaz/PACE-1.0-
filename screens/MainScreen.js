import React, { useState } from 'react';
import { LayoutAnimation, View } from 'react-native';
import BottomNavigation from '../components/BottomNavigation';
import { colors } from '../constants/colors';
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen';
import StatisticsScreen from './StatisticsScreen';

// Hosts the three main tabs and the custom bottom navigation bar.
export default function MainScreen({ navigation }) {
  const [tab, setTab] = useState('home');
  const changeTab = (key) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setTab(key);
  };
  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      {tab === 'home' && <HomeScreen navigation={navigation} onOpenProfile={() => changeTab('profile')} />}
      {tab === 'stats' && <StatisticsScreen />}
      {tab === 'profile' && <ProfileScreen />}
      <BottomNavigation active={tab} onChange={changeTab} />
    </View>
  );
}
