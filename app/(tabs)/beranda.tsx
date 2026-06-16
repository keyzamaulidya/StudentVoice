import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Menu, Heart, MessageCircle, Repeat2, Share2, MapPin, Pencil, User } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function beranda() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f3f3f5' }}>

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
            backgroundColor: '#F3F4F6', // Warna background lingkaran
            justifyContent: 'center',
            alignItems: 'center',
            borderWidth: 1.5,
            borderColor: '#5D5FEF'
          }}>
            <User size={22} color="#5D5FEF" />
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 18 }}>

        <View style={{
          backgroundColor: '#FFFFFF', borderRadius: 35, padding: 25, marginBottom: 20,
          shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 4
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?u=julian' }} style={{ width: 45, height: 45, borderRadius: 22 }} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontWeight: '800', fontSize: 15, color: '#1F2937' }}>Julian Rivers</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <MapPin size={12} color="#9CA3AF" />
                  <Text style={{ fontSize: 11, color: '#9CA3AF', marginLeft: 4 }}>Oslo, Norway</Text>
                </View>
              </View>
            </View>
            <View style={{ backgroundColor: '#EEF2FF', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#5D5FEF' }}>PRODUCTIVE</Text>
            </View>
          </View>

          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=1000' }}
            style={{ width: '100%', height: 300, borderRadius: 30, marginBottom: 15 }}
          />

          <Text style={{ fontSize: 15, color: '#374151', lineHeight: 22, marginBottom: 10 }}>
            Finally finished the new brand identity for VibePulse. The energy of this space is unmatched. ⚡
          </Text>

          <View style={{ flexDirection: 'row', marginBottom: 15 }}>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13, marginRight: 10 }}>#Project</Text>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13, marginRight: 10 }}>#Design</Text>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13 }}>#MorningFlow</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
                <Heart size={20} color="#9CA3AF" />
                <Text style={{ marginLeft: 6, fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>2.4k</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
                <MessageCircle size={20} color="#9CA3AF" />
                <Text style={{ marginLeft: 6, fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>48</Text>
              </View>
              <Repeat2 size={20} color="#9CA3AF" />
            </View>
            <Share2 size={20} color="#9CA3AF" />
          </View>
        </View>

        <View style={{
          backgroundColor: '#FFFFFF', borderRadius: 35, padding: 18, marginBottom: 100,
          shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.05, shadowRadius: 20, elevation: 4
        }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={{ uri: 'https://i.pravatar.cc/150?u=elena' }} style={{ width: 45, height: 45, borderRadius: 22 }} />
              <View style={{ marginLeft: 12 }}>
                <Text style={{ fontWeight: '800', fontSize: 15, color: '#1F2937' }}>Elena Soros</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <MapPin size={12} color="#9CA3AF" />
                  <Text style={{ fontSize: 11, color: '#9CA3AF', marginLeft: 4 }}>Kyoto, Japan</Text>
                </View>
              </View>
            </View>
            <View style={{ backgroundColor: '#FFF7ED', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 12 }}>
              <Text style={{ fontSize: 10, fontWeight: '800', color: '#F97316' }}>HAPPY</Text>
            </View>
          </View>

          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000' }}
            style={{ width: '100%', height: 300, borderRadius: 30, marginBottom: 15 }}
          />

          <Text style={{ fontSize: 15, color: '#374151', lineHeight: 22, marginBottom: 10 }}>
            Wandering through the streets of Arashiyama. The colors this season are simply surreal. 🍁
          </Text>

          <View style={{ flexDirection: 'row', marginBottom: 15 }}>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13, marginRight: 10 }}>#Life</Text>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13, marginRight: 10 }}>#Travel</Text>
            <Text style={{ color: '#5D5FEF', fontWeight: '700', fontSize: 13 }}>#KyotoDiary</Text>
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: '#F3F4F6', paddingTop: 15 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
                <Heart size={20} color="#9CA3AF" />
                <Text style={{ marginLeft: 6, fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>12.1k</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 20 }}>
                <MessageCircle size={20} color="#9CA3AF" />
                <Text style={{ marginLeft: 6, fontSize: 12, color: '#9CA3AF', fontWeight: '600' }}>142</Text>
              </View>
              <Repeat2 size={20} color="#9CA3AF" />
            </View>
            <Share2 size={20} color="#9CA3AF" />
          </View>
        </View>

      </ScrollView>

      <TouchableOpacity onPress={() => router.push('/posting')} style={{
        position: 'absolute', right: 20, bottom: 20, backgroundColor: '#5D5FEF',
        width: 65, height: 65, borderRadius: 32.5, justifyContent: 'center', alignItems: 'center',
        shadowColor: '#5D5FEF', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 10
      }}>
        <Pencil color="#FFF" size={28} />
      </TouchableOpacity>

    </SafeAreaView>
  );
}