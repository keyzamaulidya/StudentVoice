import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Menu, User, Settings, Grid, Bookmark, MapPin, Edit3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const columnWidth = (width - 50) / 3; // Menghitung lebar grid foto (3 kolom)

export default function Profil() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      
      {/* HEADER (Tetap Sama dengan Beranda & Eksplorasi) */}
      <View style={{
        paddingTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 0.5,
        borderBottomColor: '#E5E7EB'
      }}>
        <Menu size={24} color="#5D5FEF" />
        <Text style={{ fontSize: 24, fontWeight: '700', color: '#5D5FEF', letterSpacing: -0.5 }}>
          VibePulse
        </Text>
        <TouchableOpacity>
          <View style={{
            width: 38,
            height: 38,
            borderRadius: 19,
            backgroundColor: '#F3F4F6',
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1.5,
            borderColor: '#5D5FEF'
          }}>
            <User size={22} color="#5D5FEF" />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* INFO PROFIL UTAMA */}
        <View style={{ alignItems: 'center', marginTop: 30, paddingHorizontal: 20 }}>
          <View style={{ position: 'relative' }}>
            <Image 
              source={{ uri: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' }} 
              style={{ width: 110, height: 110, borderRadius: 55, backgroundColor: '#F3F4F6', borderWidth: 3, borderColor: '#5D5FEF' }} 
            />
            <TouchableOpacity style={{ 
              position: 'absolute', bottom: 0, right: 0, backgroundColor: '#5D5FEF', 
              padding: 8, borderRadius: 20, borderWidth: 3, borderColor: '#FFF' 
            }}>
              <Edit3 size={14} color="#FFF" />
            </TouchableOpacity>
          </View>

          <Text style={{ fontSize: 24, fontWeight: '800', color: '#1F2937', marginTop: 15 }}>Yunita Alfitriyani</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
            <MapPin size={14} color="#9CA3AF" />
            <Text style={{ fontSize: 14, color: '#9CA3AF', marginLeft: 4, fontWeight: '500' }}>Jakarta, Indonesia</Text>
          </View>
          
          <Text style={{ textAlign: 'center', color: '#4B5563', marginTop: 15, lineHeight: 20, paddingHorizontal: 20 }}>
            UI/UX Enthusiast & Coffee Lover. Sharing my daily vibes and creative process. ✨
          </Text>
        </View>

        {/* STATISTIK (Followers, Following, Posts) */}
        <View style={{ 
          flexDirection: 'row', 
          justifyContent: 'space-around', 
          marginTop: 30, 
          marginHorizontal: 25,
          paddingVertical: 20,
          backgroundColor: '#F8FAFF',
          borderRadius: 25
        }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1F2937' }}>124</Text>
            <Text style={{ fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>Posts</Text>
          </View>
          <View style={{ width: 1, height: '100%', backgroundColor: '#E5E7EB' }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1F2937' }}>24.5k</Text>
            <Text style={{ fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>Followers</Text>
          </View>
          <View style={{ width: 1, height: '100%', backgroundColor: '#E5E7EB' }} />
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 18, fontWeight: '800', color: '#1F2937' }}>850</Text>
            <Text style={{ fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>Following</Text>
          </View>
        </View>

        {/* TAB NAVIGASI KONTEN (Postingan / Tersimpan) */}
        <View style={{ flexDirection: 'row', marginTop: 30, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' }}>
          <TouchableOpacity style={{ flex: 1, alignItems: 'center', paddingBottom: 15, borderBottomWidth: 2, borderBottomColor: '#5D5FEF' }}>
            <Grid size={22} color="#5D5FEF" />
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, alignItems: 'center', paddingBottom: 15 }}>
            <Bookmark size={22} color="#9CA3AF" />
          </TouchableOpacity>
          <TouchableOpacity style={{ flex: 1, alignItems: 'center', paddingBottom: 15 }}>
            <Settings size={22} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* GRID POSTINGAN */}
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', padding: 5, marginTop: 5 }}>
          {[
            'https://picsum.photos/id/10/400/400',
            'https://picsum.photos/id/20/400/400',
            'https://picsum.photos/id/30/400/400',
            'https://picsum.photos/id/40/400/400',
            'https://picsum.photos/id/50/400/400',
            'https://picsum.photos/id/60/400/400',
            'https://picsum.photos/id/70/400/400',
            'https://picsum.photos/id/80/400/400',
            'https://picsum.photos/id/90/400/400',
          ].map((img, index) => (
            <TouchableOpacity key={index} style={{ margin: 5 }}>
              <Image 
                source={{ uri: img }} 
                style={{ width: columnWidth, height: columnWidth, borderRadius: 15, backgroundColor: '#F3F4F6' }} 
              />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}