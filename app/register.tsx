import React, { useState } from 'react'
import { View, Text, TextInput, Pressable, SafeAreaView, ScrollView } from 'react-native'
import { User, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'

export default function RegisterScreen() {
    const router = useRouter()
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 35, paddingTop: 80, paddingBottom: 40 }}>

                {/* HEADER SECTION */}
                <View style={{ marginBottom: 40 }}>
                    <View>
                        <Text style={{ fontSize: 50, fontWeight: '700', color: '#1A1A1A', lineHeight: 55 }}>
                            Bergabung
                        </Text>
                        <Text style={{ fontSize: 45, fontWeight: '700', color: '#1A1A1A', lineHeight: 55 }}>
                            dengan
                        </Text>
                        <Text style={{ fontSize: 45, fontWeight: '700', color: '#5D5FEF', lineHeight: 55, marginBottom: 15 }}>
                            VibePulse.
                        </Text>
                    </View>
                    <Text style={{ fontSize: 17, color: '#666', lineHeight: 22, fontWeight: '400', maxWidth: '90%' }}>
                        Mulailah perjalanan kurasi digital Anda dengan estetika yang tak tertandingi.
                    </Text>
                </View>

                {/* FORM SECTION */}
                <View style={{ gap: 18, marginBottom: 20 }}>
                    {/* NAMA LENGKAP */}
                    <View style={{ gap: 8 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#888', letterSpacing: 1 }}>NAMA LENGKAP</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 20, paddingHorizontal: 20, height: 55 }}>
                            <TextInput
                                placeholder="Masukkan nama Anda"
                                placeholderTextColor="#C4C4C4"
                                value={fullName}
                                onChangeText={setFullName}
                                style={{ flex: 1, color: '#000', fontSize: 14 }}
                            />
                            <User size={18} color="#C4C4C4" />
                        </View>
                    </View>

                    {/* EMAIL */}
                    <View style={{ gap: 8 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#888', letterSpacing: 1 }}>EMAIL</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 20, paddingHorizontal: 20, height: 55 }}>
                            <TextInput
                                placeholder="contoh@surel.com"
                                placeholderTextColor="#C4C4C4"
                                value={email}
                                onChangeText={setEmail}
                                style={{ flex: 1, color: '#000', fontSize: 14 }}
                                keyboardType="email-address"
                            />
                            <Mail size={18} color="#C4C4C4" />
                        </View>
                    </View>

                    {/* KATA SANDI */}
                    <View style={{ gap: 8 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#888', letterSpacing: 1 }}>KATA SANDI</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 20, paddingHorizontal: 20, height: 55 }}>
                            <TextInput
                                placeholder=". . . . . . . ."
                                placeholderTextColor="#C4C4C4"
                                secureTextEntry
                                value={password}
                                onChangeText={setPassword}
                                style={{ flex: 1, color: '#000', fontSize: 14 }}
                            />
                            <Lock size={18} color="#C4C4C4" />
                        </View>
                    </View>

                    {/* KONFIRMASI KATA SANDI */}
                    <View style={{ gap: 8 }}>
                        <Text style={{ fontSize: 14, fontWeight: '700', color: '#888', letterSpacing: 1 }}>KONFIRMASI KATA SANDI</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F7FA', borderRadius: 20, paddingHorizontal: 20, height: 55 }}>
                            <TextInput
                                placeholder=". . . . . . . ."
                                placeholderTextColor="#C4C4C4"
                                secureTextEntry
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                style={{ flex: 1, color: '#000', fontSize: 14 }}
                            />
                            <ShieldCheck size={18} color="#C4C4C4" />
                        </View>
                    </View>
                </View>

                {/* TERMS & POLICY */}
                <Text style={{ fontSize: 17, color: '#666', lineHeight: 18, marginBottom: 35, marginTop: 5 }}>
                    Dengan mendaftar, Anda menyetujui{' '}
                    <Text style={{ color: '#5D5FEF', fontWeight: '600' }}>Ketentuan Layanan</Text> dan{' '}
                    <Text style={{ color: '#5D5FEF', fontWeight: '600' }}>Kebijakan Privasi</Text> kami.
                </Text>

                {/* REGISTER BUTTON */}
                <Pressable onPress={() => router.push('/beranda')} style={{
                    flexDirection: 'row',
                    backgroundColor: '#5D5FEF',
                    height: 60,
                    borderRadius: 30,
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 10,
                    shadowColor: "#5D5FEF",
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.3,
                    shadowRadius: 15,
                    elevation: 8
                }}>
                    <Text style={{ color: '#FFF', fontSize: 16, fontWeight: '700' }}>Daftar Sekarang</Text>
                    <ArrowRight size={20} color="white" />
                </Pressable>

                {/* LOGIN REDIRECT */}
                <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 35 }}>
                    <Text style={{ color: '#888', fontSize: 14 }}>Sudah memiliki akun? </Text>
                    <Pressable onPress={() => router.push('/login')}>
                        <Text style={{ color: '#5D5FEF', fontSize: 14, fontWeight: '700' }}>Masuk</Text>
                    </Pressable>
                </View>

            </ScrollView>
        </SafeAreaView>
    )
}