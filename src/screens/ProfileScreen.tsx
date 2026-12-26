import { ScrollView, StyleSheet } from 'react-native';
import React from 'react';
import { COLORS } from '../constants/theme';
import ProfileCard from '../components/ProfileCard';

const ProfileScreen = () => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
    <ProfileCard name="Andrea Mitre" role="Desarrolladora" image="https://i.pravatar.cc/150?img=1" isActive={true} />
    <ProfileCard name="Abril C" role="Desarrolladora" image="https://i.pravatar.cc/150?img=12" isActive={false} />
    <ProfileCard name="Juan Perez" role="Desarrolladora" image="https://i.pravatar.cc/150?img=14" isActive={true} />
    </ScrollView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20 },
});