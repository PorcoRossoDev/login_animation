import { Link } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import Animated, { FadeInUp } from 'react-native-reanimated'

const SignUp = () => {
  return (
    <KeyboardAvoidingView
            className="flex-1 h-full"
            behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
            <View className='bg-white flex h-full'>
                <View className="flex h-full">
                    <StatusBar style='light' />
                    <Image
                        source={require('../../assets/images/background.png')}
                        className='absolute top-0 left-0 h-full w-full'
                    />
    
                    {/* Lights */}
                    <View className="flex-row justify-around w-full absolute">
                        <Animated.Image
                            entering={FadeInUp.delay(200).duration(1000).springify()}
                            className="h-[255] w-[90]"
                            source={require('../../assets/images/light.png')}
                        />
                        <Animated.Image 
                            entering={FadeInUp.delay(400).duration(1000).springify()}
                            className="h-[160] w-[65]"
                            source={require('../../assets/images/light.png')}
                        />
                    </View>
    
                    {/* Title and Form */}
                    <View className="h-full w-full flex justify-around pt-56 pb-10">
                        {/* Title */}
                        <Animated.View
                            entering={FadeInUp.duration(1000).springify()}
                            className="flex items-center"
                        >
                            <Text
                                className="text-white font-bold tracking-wider text-5xl"
                            >
                                Sign Up
                            </Text>
                        </Animated.View>
    
                        {/* Form */}
                        <View className="flex items-center mx-4 space-y-4 gap-y-4">
                            <Animated.View entering={FadeInUp.duration(1000).springify()} className="bg-black/5 rounded-2xl w-full px-4">
                                <TextInput
                                    placeholder="Username"
                                    className="py-4"
                                    placeholderTextColor={'gray'}
                                />
                            </Animated.View>
                            <Animated.View entering={FadeInUp.delay(200).duration(1000).springify()} className="bg-black/5 rounded-2xl w-full px-4">
                                <TextInput
                                    placeholder="Email"
                                    className="py-4"
                                    placeholderTextColor={'gray'}
                                />
                            </Animated.View>
                            <Animated.View entering={FadeInUp.delay(400).duration(1000).springify()} className="bg-black/5 rounded-2xl w-full px-4">
                                <TextInput 
                                    placeholder="Paswword"
                                    className="py-4"
                                    placeholderTextColor={'gray'}
                                    secureTextEntry
                                />
                            </Animated.View>
                            <Animated.View entering={FadeInUp.delay(600).duration(1000).springify()} className="w-full">
                                <TouchableOpacity className="w-full bg-sky-400 p-3 rounded-2xl mb-3 text-center">
                                    <Text className="text-white text-center font-bold text-xl">SignUp</Text>
                                </TouchableOpacity>
                            </Animated.View>
                            <Animated.View entering={FadeInUp.delay(800).duration(1000).springify()} className="flex-row justify-center">
                                <Text>Don't have an account?</Text>
                                <Link href='/(auth)/sign-in' className="text-sky-600 font-bold"> Login</Link>
                            </Animated.View>
                        </View>
                    </View>
                </View>
            </View>
        </KeyboardAvoidingView>
  )
}

export default SignUp

const styles = StyleSheet.create({})