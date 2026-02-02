import React, { useState, useContext } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput, Pressable, Linking, ActivityIndicator } from 'react-native'
import styles from './styles';
import {Formik} from 'formik';
import * as Yup from 'yup';
import  { userRegister }  from '../../api/listings'
import { colours, images } from '../../constants'
import { useFonts } from 'expo-font';
import { AntDesign, MaterialIcons } from '@expo/vector-icons'; 
import { ErrorMessage } from '../../components';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import axios from 'axios'
import AuthContext from '../../auth/context';
import authStorage from '../../auth/storage';

const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email"),
    name: Yup.string().required().min(5).label("Username"),
    password: Yup.string().required().min(8).label("Password")
});


const Register = ( {navigation} ) => {
    const authContext = useContext(AuthContext);
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState(false)

    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });
    
    if (!loaded) {
        return null;
    }

    const handleSubmit = async ({ name, email, password } ) => {

        await axios.post(userRegister, 
            { 
                name, 
                email,
                password, 
            })
            .then((response) => { 
                setError(false);
                authContext.setUser(response.data);
                authStorage.storeToken(response.data);
            })
            .catch(error => { 
                console.log(error);
                setError(true);
            }); 
    }

    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.headInnerCv}>
                <View style={styles.headInner}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()} 
                    >
                        <MaterialIcons name="keyboard-arrow-left" size={23} color={colours.darkPurple} />
                    </TouchableOpacity>

                    <View></View>

                    <View></View>
                </View>
            </View>

            <View
                style={styles.mainCover}
            >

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
                            Create An Account
                        </TextBold>
                        <TextSemibold style={styles.stitle} >
                        Sign up to create your account and manage your events.
                        </TextSemibold>

                    <View>

                        <Formik
                            initialValues={{ name: '', email: '', password: '' }}
                            // onSubmit={values => console.log(values)}
                            onSubmit={handleSubmit}
                            validationSchema={validationSchema}
                        >
                            { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting  }) => (
                               <>
                                        <ErrorMessage error="The email has already been taken" visible={error} />
                                        {/* -------------- Form -------------- */}
                                        <View>
                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("name")}
                                                onBlur={() => setFieldTouched('name')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Username'
                                                style={styles.inputField}
                                            />
                                        </View>
                                        <ErrorMessage error={errors.name} visible={touched.name} />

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
                                                    <TextBold style={styles.fontColor}>Submit</TextBold>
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

                                <TextSemibold style={styles.mTxt}>
                                        If your are creating a new account, 
                                        
                                        <Pressable  
                                            onPress={() => {
                                                Linking.openURL('https://mahive.co/terms');          
                                            }}
                                        > 
                                            <TextSemibold
                                                style={styles.sTxt2}
                                            >
                                                Terms & Conditions 
                                            </TextSemibold>
                                        </Pressable>

                                        and 

                                        <Pressable  
                                            onPress={() => {
                                                Linking.openURL('https://mahive.co/privacy-policy');          
                                            }}
                                        > 
                                            <TextSemibold
                                                style={styles.sTxt2}
                                            >
                                            Privacy Policy 
                                            </TextSemibold>  
                                        </Pressable>
                                        
                                        will apply.
                                </TextSemibold>

                            

                            <TouchableOpacity
                                onPress={()=> navigation.navigate("Login")} 
                            >
                                    <TextSemibold
                                        style={styles.mTxt}
                                    >
                                        Already Registered?    
                                        <TextSemibold
                                            style={styles.sTxt}
                                        > 
                                            Login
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

export default Register
