import React, {useState} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput, ActivityIndicator } from 'react-native'
import styles from './styles';
import { colours, images } from '../../constants'
import { AntDesign, Ionicons  } from '@expo/vector-icons'; 
import { useFonts } from 'expo-font';
import { MaterialIcons } from '@expo/vector-icons'; 
import { ErrorMessage } from '../../components';
import { passwordCode } from '../../api/listings';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import {Formik} from 'formik';
import * as Yup from 'yup';
import axios from 'axios'

const validationSchema = Yup.object().shape({
    code_password: Yup.string().required().min(6).label("Enter Code"),
    new_password: Yup.string().required().min(8).label("New Password"),
    enter_password: Yup.string().required().min(8).label("Enter Password")
});

const NewPassword = ( {navigation, route} ) => {
    const { usr } = route.params;
    const [user_id, setUserid] = useState('');
    const [error, setError] = useState(false);
    const [sucMessage, setSucMessage] = useState('');
    const [redMessage, setRedMessage] = useState('');
    const [mStatus, setMstatus] = useState('');

    const handleSubmit = async ({ code_password, new_password, enter_password } ) => {
        await axios.post(passwordCode, 
        { 
          user_id: user_id || usr,
          code_password,
          new_password,
          enter_password, 
        })
        .then((response) => { 
            setError(false);
  
            if (response.status === 201) {
              setSucMessage("Your password has been changed.")
            }
  
            if (response.status === 200) {
              setRedMessage("Both password entered are not the same.");
            }
  
            setMstatus(response.status)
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
                        Change Password
                    </TextBold>
                    <TextSemibold style={styles.stitle} >
                        Fillout the below required details to change your password.
                    </TextSemibold>


                    <View>
                    { mStatus == "200" &&
                        <TextSemibold style={styles.redMsg}>{redMessage} </TextSemibold>
                    }
                    { mStatus == "201" &&
                        <TextSemibold style={styles.greenMsg}> {sucMessage} </TextSemibold>
                    }
                        <Formik
                        initialValues={{ code_password: '', new_password: '', enter_password: '' }}
                        onSubmit={handleSubmit}
                        validationSchema={validationSchema}
                        >
                            { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting  }) => (
                                <>
                                    <ErrorMessage error="Incorrect code, please re-enter code again" visible={error}/>
                                    <View>
                                            <TextInput
                                                    style={styles.hiddenText} 
                                                    onChangeText={text => setUserid(text)}
                                                    placeholder="userid"
                                                    defaultValue={usr}
                                            />

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("code_password")}
                                                onBlur={() => setFieldTouched('code_password')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Enter Code'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.code_password} visible={touched.code_password} />

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("new_password")}
                                                onBlur={() => setFieldTouched('new_password')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Create New Password'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.new_password} visible={touched.new_password} />

                                            <TextInput
                                                autoCapitalize='none'
                                                onChangeText={handleChange("enter_password")}
                                                onBlur={() => setFieldTouched('enter_password')}
                                                placeholderTextColor={colours.gray1}
                                                placeholder = 'Enter New Password'
                                                style={styles.inputField}
                                            />
                                            <ErrorMessage error={errors.enter_password} visible={touched.enter_password} />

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
                                    </View>
                                </>
                            ) }
                        </Formik>
                    </View>


        </View>


        <StatusBar style="auto" />   
    </SafeAreaView>
  )
}

export default NewPassword