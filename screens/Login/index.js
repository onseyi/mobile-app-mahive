import React, { useState, useContext } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput, Pressable, Linking, ActivityIndicator} from 'react-native'
import styles from './styles';
import {Formik} from 'formik';
import * as Yup from 'yup';
import  { userLogin, resetPassword }  from '../../api/listings'
import { colours, images } from '../../constants'
import { useFonts } from 'expo-font';
import { AntDesign, Ionicons  } from '@expo/vector-icons'; 
import { ErrorMessage } from '../../components';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import axios from 'axios'
import AuthContext from '../../auth/context';
import authStorage from '../../auth/storage';

const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email"),
    password: Yup.string().required().min(8).label("Password")
});

const Login = ( {navigation} ) => {
    const authContext = useContext(AuthContext);
    const [LoginFailed, setLoginFailed] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });
    
    if (!loaded) {
        return null;
    }


    const handleSubmit = async ( { email, password } ) =>{
        await axios.post(userLogin, 
        { 
            email, 
            password,
            device_name: 'mobile' 
        })
        .then((response) => { 
            setLoginFailed(false);
            var user = response.data;
            user.user.firstLogin = 1
            authContext.setUser(user);
            authStorage.storeToken(JSON.stringify(user));
            // console.log(response.data);
            // console.log(response.data.user.email);
            // console.log(response.data.token);
        })
        .catch(error => { 
            console.log(error);
            setLoginFailed(true);
        }); 
    }

    return (
        <SafeAreaView style={styles.container}>


                <View style={styles.headInnerCv}>                    
                    <View style={styles.headInner}>
                            <View></View>

                            <View></View>

                            <TouchableOpacity
                                onPress={() => navigation.goBack()} 
                            >
                                <Ionicons name="close" size={20} color={colours.darkPurple} />
                            </TouchableOpacity>
                    </View>
                </View>

            <View style={styles.mainCover} >
                    <TouchableOpacity
                        onPress={ () => navigation.navigate ('Events') }
                    >

                        <Image 
                            source={images.logo}
                            resizeMode="contain"
                            style={styles.logoSz}
                        />

                    </TouchableOpacity>

                        
                        <TextBold style={styles.title} >
                        Welcome back
                        </TextBold>
                        <TextSemibold style={styles.stitle} >
                            Sign in to your account and manage your events .
                        </TextSemibold>

                    <View>

                        <Formik
                            initialValues={{ email: '', password: '', device_name: '' }}
                            // onSubmit={values => console.log(values)}
                            onSubmit={handleSubmit}
                            validationSchema={validationSchema}
                        >
                            { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting }) => (
                               <>
                                        <ErrorMessage error="Invalid email or password" visible={LoginFailed}/>
                                        {/* -------------- Form -------------- */}
                                        <View>
                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("email")}
                                                onBlur={() => setFieldTouched('email')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Email Address'
                                                keyboardType='email-address'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.email} visible={touched.email} />
                                        </View>

                                        <View>
                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("password")}
                                                onBlur={() => setFieldTouched('password')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Password'
                                                style={styles.inputField}
                                                secureTextEntry={!showPassword}
                                            /> 

                                                <TouchableOpacity 
                                                    style={styles.toggle}
                                                    onPress={() => setShowPassword(!showPassword)}
                                                >
                                                    <AntDesign name={showPassword ? "eyeo" : "eye" } size={20} color={colours.darkPurple} /> 
                                                </TouchableOpacity>     
                                        </View>
                                        <ErrorMessage error={errors.password} visible={touched.password}  />

                                        {/* -------------- Btm -------------- */}
                                        <View>
                                            {!isSubmitting &&
                                                <TouchableOpacity 
                                                    style={styles.submitBtn}
                                                    onPress={ handleSubmit }
                                                >
                                                    <TextBold style={styles.fontColor}>Sign In</TextBold>
                                                </TouchableOpacity>
                                            }

                                            {isSubmitting &&
                                                <TouchableOpacity 
                                                    style={styles.submitBtn}
                                                    disabled={true}
                                                >
                                                    <ActivityIndicator size="large" color={colours.white}/>
                                                </TouchableOpacity>
                                            }

                                        </View>                              
                               </> 
                            ) }
                        </Formik>



                        {/* -------------- Register / Password -------------- */}
                        <View
                            style={styles.linkDetail}
                        >
                            <Pressable  
                                // onPress={() => {
                                //     Linking.openURL(resetPassword);          
                                // }}
                                onPress={()=> navigation.navigate("Password")}
                            > 
                                    <TextSemibold
                                        style={styles.cPurple}
                                    >
                                        Forgot your password?
                                    </TextSemibold>
                            </Pressable>

                            <TouchableOpacity
                                onPress={()=> navigation.navigate("Register")}
                            >
                                    <TextSemibold
                                        style={styles.mTxt}
                                    >
                                        Don't have an account yet?    
                                        <TextSemibold
                                            style={styles.sTxt}
                                        > 
                                            Register
                                        </TextSemibold> 

                                    </TextSemibold>                    
                            </TouchableOpacity>

                        </View>

                    </View>
                    
            </View>

            <StatusBar style="auto" />   
        </SafeAreaView>
    )
}

export default Login
