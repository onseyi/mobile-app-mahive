import React from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput } from 'react-native'
import styles from './styles';
import {Formik} from 'formik';
import * as Yup from 'yup';
import { colours, images } from '../../constants'
import { useFonts } from 'expo-font';
import { MaterialIcons } from '@expo/vector-icons'; 
import { ErrorMessage } from '../../components';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';


const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email")
});

const Password = ( {navigation} ) => {
    
    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });
    
    if (!loaded) {
        return null;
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
                        Forgot Password
                        </TextBold>
                        <TextSemibold style={styles.stitle} >
                        Please enter your email address and we will send you an email about how to reset your password. 
                        </TextSemibold>

                    <View>

                        <Formik
                            initialValues={{ email: '' }}
                            onSubmit={values => console.log(values)}
                            validationSchema={validationSchema}
                        >
                            { ({ handleChange, handleSubmit, errors, setFieldTouched, touched }) => (
                               <>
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

                                        {/* -------------- Btm -------------- */}
                                        <View>
                                            <TouchableOpacity 
                                                style={styles.submitBtn}
                                                onPress={ handleSubmit }
                                            >
                                                    <TextBold style={styles.fontColor}>Send Password</TextBold>
                                            </TouchableOpacity>
                                        </View>                              
                               </> 
                            ) }
                        </Formik>



                        {/* -------------- Register / Password -------------- */}
                        <View
                            style={styles.linkDetail}
                        >
                            <TouchableOpacity
                                onPress={()=> navigation.navigate("Password")}
                            >
                                    <TextSemibold
                                        style={styles.cPurple}
                                    >
                                        Forgot your password?
                                    </TextSemibold>
                            </TouchableOpacity>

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

export default Password
