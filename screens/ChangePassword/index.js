import React, {useEffect, useState, useContext, useRef} from 'react'
import { TextInput, View, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'
import { Image } from 'react-native-expo-image-cache';
import { colours } from '../../constants';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import styles from './styles';
import { passwordChange, userban } from '../../api/listings';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import { ErrorMessage } from '../../components';
import AuthContext from '../../auth/context';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import {Formik} from 'formik';
import * as Yup from 'yup';
import axios from 'axios'

const validationSchema = Yup.object().shape({
  new_password: Yup.string().required().min(8).label("New Password"),
  enter_password: Yup.string().required().min(8).label("Enter Password")
});

const ChangePassword = ({navigation}) => {
  const { user, setUser } = useContext(AuthContext);
  const [user_id, setUserid] = useState('');
  const [error, setError] = useState(false);
  const [sucMessage, setSucMessage] = useState('');
  const [redMessage, setRedMessage] = useState('');
  const [mStatus, setMstatus] = useState('');

  const [loaded] = useFonts({
      Montserrat: require('../../assets/fonts/Montserrat-SemiBold.ttf'),
  });

  if (!loaded) {
      return null;
  }

  const handleSubmit = async ({ new_password, enter_password } ) => {
      await axios.post(passwordChange, 
      { 
        user_id: user_id || user?.user?.user_id,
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
    <View>
                <View style={styles.pHeader}>  
                    <View style={styles.headerSec}>
                        <TouchableOpacity onPress={() => navigation.goBack()}  >
                            <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                        </TouchableOpacity>

                        <TextSemibold  style={styles.wTxt}>
                            Settings
                        </TextSemibold>

                        <Image 
                        uri={userban + '/' + user?.user?.user_image}
                        style={styles.usrSz}
                        />

                    </View>
                </View>


                <View style={styles.subTitle}>
                    <TextSemibold  style={styles.sTxt}>
                        Change Password
                    </TextSemibold>

                    <AntDesign name="setting" size={22} color={colours.purple}/>
                </View>

                <View style={styles.mContain}>
                    <TextSemibold style={styles.noticeTx}>
                      Fillout the below required details to change your password.
                    </TextSemibold>


                    { mStatus == "200" &&
                        <TextSemibold style={styles.redMsg}>{redMessage} </TextSemibold>
                    }
                    { mStatus == "201" &&
                        <TextSemibold style={styles.greenMsg}> {sucMessage} </TextSemibold>
                    }

                    <Formik
                      initialValues={{ new_password: '', enter_password: '' }}
                      onSubmit={handleSubmit}
                      validationSchema={validationSchema}
                    >
                        { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting  }) => (
                          <View>
                                <TextInput
                                        style={styles.hiddenText} 
                                        onChangeText={text => setUserid(text)}
                                        placeholder="userid"
                                        defaultValue={user?.user?.user_id}
                                />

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
                                                    <TextBold style={styles.fontColor}>Save Changes</TextBold>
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
                        ) }
                    </Formik>
                </View>



      <StatusBar style="auto" />  
    </View>
  )
}

export default ChangePassword