import React, {useState, useEffect, useContext} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, FlatList, TouchableOpacity, Dimensions, Modal, Pressable, TextInput, ActivityIndicator } from 'react-native'
import styles from './styles';
import { colours, images } from '../../constants';
import { MaterialIcons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { getInviteEvent, findInviteEvent, userban } from '../../api/listings';
import AuthContext from '../../auth/context';
import { ErrorMessage } from '../../components';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import {Formik} from 'formik';
import * as Yup from 'yup';
import axios from 'axios'

const validationSchema = Yup.object().shape({
  invitee_email: Yup.string().required().email().label("Email"),
  invitee_code: Yup.string().required().min(7).label("Invitation Code")
});

const MyInvite = ({navigation}) => {
  const { user, setUser } = useContext(AuthContext);
  const [error, setError] = useState(false)
  const [modalVisible, setModalVisible] = useState(false);
  const [inviteData, setInvite] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState();
  const [sucMessage, setSucMessage] = useState('');
  const [redMessage, setRedMessage] = useState('');
  const [mStatus, setMstatus] = useState('');


  const handleSubmit = async ({ invitee_email, invitee_code } ) => {
        await axios.post(findInviteEvent, 
        { 
            invitee_email,
            invitee_code, 
        })
        .then((response) => { 
            setError(false);

            if (response.status === 201) {
              setSucMessage("Event invite have been retrieved.")
            }

            if (response.status === 200) {
              setRedMessage("You have already retrieved this invite.");
            }

            setMstatus(response.status)

            // console.log(response.status)
            // console.log(response.data)
        })
        .catch(error => { 
          setError(true);
          console.log(error.response);
        }); 
  }

  useEffect(() => {
    setIsLoading(true)
    axios.get(getInviteEvent +  user?.user?.email)
    .then((response) => {
        setInvite(response.data)
        setIsLoading(false)
    })
      .catch((error) => { console.log(error)  });
  }, []);

  return (
    <View style={styles.container}>
        <View style={styles.pHeader}>  
            <View style={styles.headerSec}>
                <TouchableOpacity onPress={() => navigation.goBack()}  >
                    <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                </TouchableOpacity>

                <TextSemibold  style={styles.wTxt}>
                    My Invite
                </TextSemibold>

                <Image 
                  source={{ uri: userban + '/' + user?.user?.user_image }} 
                  style={styles.usrSz}
                />

            </View>
        </View>

        <View style={styles.subTitle}>
            <TextSemibold  style={styles.sTxt}>
            Invite
            </TextSemibold>

            <FontAwesome5 name="envelope-open" size={22} color={colours.purple} />
            
        </View>


        <View style={{backgroundColor:colours.white}}>
            <View style={styles.noticeBx}>
              <View style={styles.noticeIn}>

                  <TextSemibold style={styles.noticeTx}>
                      To retrieve your invitation, click get invite and enter the requested details.
                  </TextSemibold>

                  <Pressable  onPress={() => setModalVisible(true)}>
                    <TextSemibold style={styles.noticeBtn}>Get Invite</TextSemibold>
                  </Pressable>
                  
              </View>
            </View>
        </View>



        <Modal
            animationType="fade"
            transparent={true}
            visible={modalVisible}  
            hasBackdrop={true} 
            backdropOpacity={0.2}
            backdropColor="black"     
            style={ styles.modal }   
            onRequestClose={() => {
                setModalVisible(!modalVisible);
            }}
        >
                {/* --------- Model View --------- */}
                <View style={styles.centeredView}>
                    <View style={styles.modelBackDrop}>
                        <View style={styles.modalView}>

                      
                            <TextBold style={styles.modalTitle}>
                              Get Invitation
                            </TextBold>
                            <TextSemibold style={styles.modalSub}>
                              Enter the email address that received the invitation and also the code in the below field.
                            </TextSemibold>

                            <Pressable
                                style={styles.button}
                                onPress={() => setModalVisible(!modalVisible)}
                            >
                                    <View style={styles.close}>
                                        <AntDesign name="closecircleo" size={24} color={colours.purple} />
                                    </View>
                            </Pressable>
            

                            { mStatus == "200" &&
                                <TextSemibold style={styles.redMsg}>{redMessage} </TextSemibold>
                            }
                            { mStatus == "201" &&
                                <TextSemibold style={styles.greenMsg}> {sucMessage} </TextSemibold>
                            }


                            <Formik
                              initialValues={{ invitee_email: '', invitee_code: '' }}
                              onSubmit={handleSubmit}
                              validationSchema={validationSchema}
                            >
                              { ({ handleChange, handleSubmit, errors, setFieldTouched, touched, isSubmitting }) => (
                                <>                                
                                  <View>
                                    <ErrorMessage error='This combination does not exist in the event invite' visible={error} />
                                      <TextInput
                                        autoCapitalize='none'
                                        onChangeText={handleChange("invitee_email")}
                                        onBlur={() => setFieldTouched('invitee_email')}
                                        placeholderTextColor={colours.gray1}
                                        placeholder = 'Email Address'
                                        keyboardType='email-address'
                                        style={styles.inputField}
                                      />
                                      <ErrorMessage error={errors.invitee_email} visible={touched.invitee_email} />

                                      <TextInput
                                         autoCapitalize = {"characters"}
                                        onChangeText={handleChange("invitee_code")}
                                        onBlur={() => setFieldTouched('invitee_code')}
                                        placeholderTextColor={colours.gray1}
                                        placeholder = 'Invitation Code'
                                        style={styles.inputField}
                                      />
                                      <ErrorMessage error={errors.invitee_code} visible={touched.invitee_code} />
                                  </View>

                                  <View>
                                            {!isSubmitting &&
                                                <TouchableOpacity 
                                                    style={styles.submitBtn}
                                                    onPress={ handleSubmit }
                                                >
                                                    <TextBold style={styles.fontColor}>Get Invite</TextBold>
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

                        </View>
                    </View>
                </View>
        </Modal>

              <FlatList
                    data = {inviteData}
                    listKey="inVitation"
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator = {false}  
                    renderItem={({item}) => {
                      return (

                        <View >
                          <TouchableOpacity 
                            onPress={() => navigation.navigate ('Invitation', {invitedetail: item})}
                            style={styles.iCover}
                          >

                                <View>
                                  <View style={styles.inviteIcon}>
                                    <FontAwesome5 name="envelope-open-text" size={40} color={colours.purple} />
                                  </View>
                                </View>
                
                                <View style={styles.txtW}>
                                    <TextBold style={styles.eventH2}>
                                        {item.event_name}
                                    </TextBold>
                                    <TextSemibold style={styles.eventH3}>
                                        {item.venue_name}
                                    </TextSemibold>
                                    <TextSemibold style={styles.eventH3a}>
                                        {item.invitee_code}
                                    </TextSemibold>
                                </View>
              
                          </TouchableOpacity>
                        </View>

                        )
                    }}
                    ItemSeparatorComponent={ () => 
                        <View style={styles.mH}>
                            <View style={styles.line} />
                        </View> 
                    }
                />
        

	      <StatusBar style="auto" />  
    </View>
  )
}

export default MyInvite