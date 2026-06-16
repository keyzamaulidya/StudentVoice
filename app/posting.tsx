import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { ArrowLeft, Camera, Smile, Tag, MapPin } from 'lucide-react-native';
import { router } from 'expo-router';

export default function CreatePost() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      
      {/* HEADER: Back Arrow, Title, Post Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/beranda')}>
          <ArrowLeft size={26} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create Post</Text>
        <TouchableOpacity style={styles.postButton}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 25 }}>
        
        {/* USER INFO SECTION */}
        <View style={styles.userSection}>
          <Image 
            source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' }} 
            style={styles.avatar} 
          />
          <View style={{ marginLeft: 15 }}>
            <Text style={styles.userName}>Yunita Alfitriyani</Text>
            <Text style={styles.postStatus}>Posting to Public</Text>
          </View>
        </View>

        {/* INPUT AREA CARD */}
        <View style={styles.inputCard}>
          <TextInput
            placeholder="Apa yang Anda pikirkan?"
            placeholderTextColor="#9CA3AF"
            multiline
            style={styles.textInput}
          />

          {/* ADD MEDIA AREA (Dashed Border) */}
          <TouchableOpacity style={styles.mediaPlaceholder}>
            <View style={styles.mediaIconCircle}>
              <Camera size={28} color="#9CA3AF" />
            </View>
            <Text style={styles.addMediaText}>Add Media</Text>
            <Text style={styles.subMediaText}>Images or Videos</Text>
          </TouchableOpacity>
        </View>

        {/* VIBE CHECK SECTION */}
        <View style={styles.sectionHeader}>
          <Smile size={20} color="#92400E" />
          <Text style={styles.sectionTitle}>VIBE CHECK</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 25 }}>
          {['HAPPY', 'SAD', 'ANGRY', 'PEACEFUL'].map((vibe, i) => (
            <TouchableOpacity key={i} style={[styles.vibeBadge, vibe === 'HAPPY' && styles.vibeActive]}>
              <Text style={[styles.vibeText, vibe === 'HAPPY' && styles.vibeTextActive]}>{vibe}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* CATEGORIES SECTION */}
        <View style={styles.sectionHeader}>
          <Tag size={20} color="#5D5FEF" />
          <Text style={styles.sectionTitle}>CATEGORIES</Text>
        </View>
        <View style={styles.categoryContainer}>
          {['#Belajar', '#Curhat', '#Project', '#Life'].map((cat, i) => (
            <TouchableOpacity key={i} style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* LOCATION SECTION */}
        <TouchableOpacity style={styles.locationContainer}>
          <View style={styles.locationIconCircle}>
             <MapPin size={18} color="#9CA3AF" />
          </View>
          <Text style={styles.locationText}>Add location (optional)</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  postButton: {
    backgroundColor: '#5D5FEF',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F3F4F6',
  },
  userName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  postStatus: {
    fontSize: 12,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 35,
    padding: 25,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    // Shadow agar terasa melayang sesuai tema sebelumnya
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 2,
  },
  textInput: {
    fontSize: 18,
    color: '#374151',
    fontWeight: '500',
    minHeight: 100,
    textAlignVertical: 'top',
  },
  mediaPlaceholder: {
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaIconCircle: {
    marginBottom: 10,
  },
  addMediaText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4B5563',
  },
  subMediaText: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#4B5563',
    marginLeft: 10,
    letterSpacing: 1,
  },
  vibeBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginRight: 10,
  },
  vibeActive: {
    backgroundColor: '#FEF3C7', // Warna kuning muda untuk HAPPY
  },
  vibeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#9CA3AF',
  },
  vibeTextActive: {
    color: '#D97706',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryBadge: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categoryText: {
    color: '#5D5FEF',
    fontWeight: '700',
    fontSize: 13,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
    backgroundColor: '#F9FAFB',
    padding: 15,
    borderRadius: 20,
  },
  locationIconCircle: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationText: {
    marginLeft: 12,
    fontSize: 14,
    color: '#9CA3AF',
    fontWeight: '500',
  },
});