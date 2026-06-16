import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Dimensions } from 'react-native';
import { Menu, Search, TrendingUp, ChevronRight, Clock, User } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function Eksplorasi() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f8faff' }}>
      
      {/* HEADER (Sama persis dengan Beranda) */}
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

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* JUDUL HALAMAN */}
        <View style={{ paddingHorizontal: 20, marginTop: 25 }}>
          <Text style={{ fontSize: 30, fontWeight: '800', color: '#1F2937' }}>Jelajahi Berita</Text>
        </View>

        {/* SEARCH BAR */}
        <View style={{ 
          marginHorizontal: 20, 
          marginTop: 20, 
          flexDirection: 'row', 
          alignItems: 'center', 
          backgroundColor: '#efeff3', 
          borderRadius: 20, 
          paddingHorizontal: 15,
          height: 55
        }}>
          <Search size={20} color="#9CA3AF" />
          <TextInput 
            placeholder="Cari topik, berita, atau tren..." 
            placeholderTextColor="#9CA3AF"
            style={{ flex: 1, marginLeft: 10, fontSize: 14, fontWeight: '500' }}
          />
        </View>

        {/* TRENDING SECTION */}
        <View style={{ marginTop: 30 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TrendingUp size={20} color="#92400E" />
              <Text style={{ fontSize: 20, fontWeight: '700', color: '#1F2937', marginLeft: 8 }}>Trending</Text>
            </View>
            <TouchableOpacity>
              <Text style={{ color: '#5D5FEF', fontWeight: '600', fontSize: 14 }}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20 }}>
            {/* Card Trending Utama */}
            <TouchableOpacity style={{ width: width * 0.85, height: 420, marginRight: 15, borderRadius: 35, overflow: 'hidden' }}>
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000' }} 
                style={{ width: '100%', height: '100%' }}
              />
              {/* Overlay Gradasi Manual */}
              <View style={{ 
                position: 'absolute', bottom: 0, left: 0, right: 0, top: 0, 
                backgroundColor: 'rgba(0,0,0,0.3)', justifyContent: 'flex-end', padding: 25 
              }}>
                <View style={{ backgroundColor: '#FFEDD5', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 10, alignSelf: 'flex-start', marginBottom: 12 }}>
                  <Text style={{ color: '#92400E', fontSize: 10, fontWeight: '900' }}>TEKNOLOGI</Text>
                </View>
                <Text style={{ color: '#FFF', fontSize: 24, fontWeight: '800', lineHeight: 30 }}>
                  Masa Depan Gaming: Integrasi AI di Dunia Terbuka
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12 }}>
                  <Clock size={14} color="#E5E7EB" />
                  <Text style={{ color: '#E5E7EB', fontSize: 12, marginLeft: 6 }}>2 jam yang lalu</Text>
                </View>
              </View>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* BERITA TERBARU SECTION */}
        <View style={{ marginTop: 35, paddingHorizontal: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: '#1F2937' }}>Berita Terbaru</Text>
            <TouchableOpacity style={{ backgroundColor: '#F3F4F6', padding: 6, borderRadius: 10 }}>
              <ChevronRight size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {/* List Item Berita */}
          {[
            { cat: 'EKONOMI', sub: 'Portal Bisnis', title: 'Pertumbuhan Startup di Asia Tenggara Mencapai Rekor Baru Tahun Ini', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=300' },
            { cat: 'GAYA HIDUP', sub: 'Urban Life', title: 'Tren Fashion Retro Kembali Mendominasi Runway Paris Fashion Week', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=300' },
            { cat: 'SAINS', sub: 'Info Sains', title: 'Terobosan Baru dalam Teknologi Baterai Berbasis Air untuk Penyimpanan Energi', img: 'https://picsum.photos/id/160/300/300' },
            { cat: 'KESEHATAN', sub: 'Health Plus', title: 'Pola Makan Plant-Based Terbukti Kurangi Risiko Penyakit Kronis', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=300' },
          ].map((item, index) => (
            <TouchableOpacity key={index} style={{ flexDirection: 'row', marginBottom: 22, alignItems: 'center' }}>
              <View style={{ flex: 1, paddingRight: 15 }}>
                <Text style={{ fontSize: 10, fontWeight: '800', color: '#5D5FEF' }}>
                    {item.cat} <Text style={{ color: '#9CA3AF', fontWeight: '400' }}> • {item.sub}</Text>
                </Text>
                <Text style={{ fontSize: 15, fontWeight: '700', color: '#1F2937', marginTop: 6, lineHeight: 20 }} numberOfLines={3}>
                  {item.title}
                </Text>
              </View>
              <Image source={{ uri: item.img }} style={{ width: 90, height: 90, borderRadius: 22 }} />
            </TouchableOpacity>
          ))}

          {/* Tombol Muat Lebih Banyak */}
          <TouchableOpacity style={{ 
            backgroundColor: '#E5E7EB', 
            paddingVertical: 16, 
            borderRadius: 20, 
            marginTop: 10, 
            alignItems: 'center' 
          }}>
            <Text style={{ fontWeight: '700', color: '#4B5563', fontSize: 14 }}>Muat Berita Lainnya</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}