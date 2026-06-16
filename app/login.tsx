import React, { useState } from 'react'
import { View, Text, TextInput, Pressable, SafeAreaView } from 'react-native'
import AsyncStorage from "@react-native-async-storage/async-storage"
import { Mail, Lock, Eye, ArrowRight,Heart, Image as ImageIcon } from 'lucide-react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'

export default function LoginScreen() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [secure, setSecure] = useState(true)

    const handleLogin = async () => {
        try {
            await AsyncStorage.setItem("user_session", JSON.stringify({ email, password }))
            alert("Berhasil Masuk!")
        } catch (e) { console.log(e) }
    }

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 30 }}>
            
            {/* LOGO SECTION */}
            <View style={{ alignItems: 'center', marginTop: 80, marginBottom: 50 }}>
                <View style={{ width: 100, height: 100, borderRadius: 50, backgroundColor: '#5D5FEF', justifyContent: 'center', alignItems: 'center', shadowColor: "#5D5FEF", shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15, elevation: 10 }}>
                    <Heart color="white" size={45} />
                </View>
                <Text style={{ fontSize: 40, fontWeight: 'bold', color: '#5D5FEF', marginTop: 15 }}>Student Voice</Text>
                <Text style={{ fontSize: 17, color: '#333', fontWeight: 600}}>Digital Curator Experience</Text>
            </View>

            {/* FORM SECTION */}
            <View style={{ gap: 20 }}>
                <View>
                    <Text style={{ fontSize: 17, marginBottom: 10,  color: '#444', fontWeight: 600 }}>Surel</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F6F8', borderRadius: 25, paddingHorizontal: 20, height: 55 }}>
                        <Mail size={20} color="#000000" style={{ marginRight: 20 }} />
                        <TextInput placeholder="nama@email.com" placeholderTextColor="#9CA3AF" value={email} onChangeText={setEmail} style={{ flex: 1, color: '#000' }} />
                    </View>
                </View>

                <View>
                    <Text style={{ fontSize: 17, marginBottom: 10,  color: '#444', fontWeight: 600 }}>Kata Sandi</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F6F8', borderRadius: 25, paddingHorizontal: 20, height: 55 }}>
                        <Lock size={20} color="#000000" style={{ marginRight: 20 }} />
                        <TextInput placeholder=". . . . . . . ." placeholderTextColor="#9CA3AF" secureTextEntry={secure} value={password} onChangeText={setPassword} style={{ flex: 1, color: '#000' }} />
                        <Pressable onPress={() => setSecure(!secure)}><Eye size={20} color="#9CA3AF" /></Pressable>
                    </View>
                    <Pressable><Text style={{ textAlign: 'right', marginTop: 10, color: '#000000', fontSize: 17,fontWeight: 600 }}>Lupa sandi?</Text></Pressable>
                </View>
            </View>

            {/* BUTTONS */}
            <View style={{ alignItems: 'center', marginTop: 40 }}>
                <Pressable onPress={() => router.push('/beranda')} style={{ width: '100%', height: 60, backgroundColor: '#5D5FEF', borderRadius: 30, justifyContent: 'center', alignItems: 'center', shadowColor: "#5D5FEF", shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 }}>
                    <Text style={{ color: '#FFF', fontSize: 18, fontWeight: 'bold' }}>Masuk</Text>
                </Pressable>
                
                <Text style={{ color: '#666', marginTop: 30, marginBottom: 15 }}>Belum punya akun?</Text>
                <Pressable
                onPress={() => router.push('/register')} style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '#EAECEF', paddingVertical: 18, paddingHorizontal: 40, borderRadius: 25, gap: 10 }}>
                    <Text style={{ color: '#5D5FEF', fontWeight: 'bold' }}>Daftar Sekarang</Text>
                    <ArrowRight size={20} color="#5D5FEF" />
                </Pressable>
            </View>

            {/* FOOTER */}
            <View style={{ position: 'absolute', bottom: 40, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 }}>
                <View style={{ height: 1, width: 30, backgroundColor: '#DDD' }} />
                <Text style={{ color: '#CCC', fontSize: 10, letterSpacing: 1 }}>EDITORIAL V1.0</Text>
                <View style={{ height: 1, width: 30, backgroundColor: '#DDD' }} />
            </View>
        </SafeAreaView>
    )
}