import React, {useEffect, useState, useContext, useRef} from 'react'
import { SafeAreaView, View, TouchableOpacity, Linking, Pressable } from 'react-native'
import { Image } from 'react-native-expo-image-cache';
import { colours } from '../../constants';
import { StatusBar } from 'expo-status-bar';
import styles from './styles';
import { bookmarkEvent, eventban, userban } from '../../api/listings';
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import AuthContext from '../../auth/context';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';

const Settings = ({navigation}) => {
    const { user, setUser } = useContext(AuthContext);
    const [modalVisible, setModalVisible] = useState(false);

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
                        Settings
                    </TextSemibold>

                    <AntDesign name="setting" size={22} color={colours.purple}/>
                </View>

                <View style={styles.mContain}>
                    <TextBold style={styles.eventH2}>About</TextBold>
                    <Pressable  
                        onPress={() => {
                            Linking.openURL('https://mahive.co/');          
                        }}
                    > 
                            <TextSemibold style={styles.eventH3}>About Mahive</TextSemibold>
                    </Pressable>

                    <Pressable  
                        onPress={() => {
                            Linking.openURL('https://mahive.co/terms');          
                        }}
                    > 
                        <TextSemibold style={styles.eventH3}>Terms of Service</TextSemibold>
                    </Pressable>


                    <Pressable  
                        onPress={() => {
                            Linking.openURL('https://mahive.co/privacy-policy');          
                        }}
                    > 
                        <TextSemibold style={styles.eventH3}>Privacy Policy</TextSemibold>
                    </Pressable>
                    <View style={styles.dline} />


                    <TextBold style={styles.eventH2}>Profile</TextBold>
                    <TextSemibold style={styles.eventH3a}>{user?.user?.user_id}</TextSemibold>                    
                    <TextSemibold style={styles.eventH3a}>{user?.user?.email}</TextSemibold>
                    <View style={styles.dline} />


                    <TextBold style={styles.eventH2}>Security</TextBold>
                        <TouchableOpacity
                            onPress={()=> navigation.navigate("ChangePassword")} 
                        >
                            <TextSemibold style={styles.eventH3}>Change Password</TextSemibold>                      
                        </TouchableOpacity>
                    <View style={styles.dline} />

                    <TextBold style={styles.eventH2}>Support</TextBold>
                        <TextSemibold style={styles.eventH3a}>support@mahive.co</TextSemibold>                      
                    <View style={styles.dline} />

                    <TextSemibold style={styles.eventH3b}>Mahive</TextSemibold>                      
                    <TextSemibold style={styles.eventH3}>© 2022 Mahive. All rights Reserved </TextSemibold>                      
                </View>

            <StatusBar style="auto" />  
        </View>
    )
}

export default Settings