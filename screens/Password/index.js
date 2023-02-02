import React, {useState} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput } from 'react-native'
import styles from './styles';
import { colours, images } from '../../constants'
import { useFonts } from 'expo-font';
import { MaterialIcons } from '@expo/vector-icons'; 
import { ErrorMessage } from '../../components';
import { checkPassword } from '../../api/listings';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import {Formik} from 'formik';
import * as Yup from 'yup';
import axios from 'axios'

const validationSchema = Yup.object().shape({
    email: Yup.string().required().email().label("Email")
});

const Password = ( {navigation} ) => {
    const [error, setError] = useState(false);
    const [sucMessage, setSucMessage] = useState('');
    const [mStatus, setMstatus] = useState('');
  
    const [loaded] = useFonts({
        Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
    });
    
    if (!loaded) {
        return null;
    }

    const handleSubmit = async ( { email } ) =>{
        await axios.post(checkPassword, 
        { 
            email,
        })
        .then((response) => { 
            setError(false);

            if (response.status === 201) {
              setSucMessage("Email address is successful")
              navigation.navigate('NewPassword', {usr: response.data.user.user_id})
            // navigation.navigate("ChatBox", {idevent: eventdetail}) : 
            }

            setMstatus(response.status)

            // console.log(response.status)
            // console.log(response.data)
            // console.log(response.data.user.user_id)
        })
        .catch(error => { 
          setError(true);
          console.log(error.response);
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
                        Forgot Password
                        </TextBold>
                        <TextSemibold style={styles.stitle} >
                        Please enter your email address and we will send you an email about how to reset your password. 
                        </TextSemibold>

                    <View>


                        { mStatus == "201" &&
                                <TextSemibold style={styles.greenMsg}> {sucMessage} </TextSemibold>
                        }

                        <Formik
                            initialValues={{ email: '' }}
                            onSubmit={handleSubmit}
                            validationSchema={validationSchema}
                        >
                            { ({ handleChange, handleSubmit, errors, setFieldTouched, touched }) => (
                               <>
                               <ErrorMessage error="The provided email is not avaliable" visible={error}/>
                               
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
                                                    <TextBold style={styles.fontColor}>Submit</TextBold>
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
                                onPress={()=> navigation.navigate("Login")}
                            >
                                    <TextSemibold
                                        style={styles.cPurple}
                                    >
                                        Back to Login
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
