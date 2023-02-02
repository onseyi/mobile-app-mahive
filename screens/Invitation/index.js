import React from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, SafeAreaView, TouchableOpacity } from 'react-native'
import { Image } from 'react-native-expo-image-cache'
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { eventban } from '../../api/listings';
import QRCode from 'react-native-qrcode-svg';
import { usePreventScreenCapture } from 'expo-screen-capture';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';

const Invitation = ({navigation, route}) => {
    usePreventScreenCapture();
    const { invitedetail } = route.params;

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.pHeader}>  
            <View style={styles.headerSec}>
                <TouchableOpacity onPress={() => navigation.goBack()}  >
                    <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                </TouchableOpacity>

                <TextSemibold  style={styles.wTxt}>
                    Invitation
                </TextSemibold>

                <View></View>
            </View>
        </View>

        <View style={styles.cover}>
            <View style={styles.innerInviteCv}>
                
                <Image 
                    uri={ eventban + '/' + invitedetail.event_image }
                    resizeMode="cover"
                    style={styles.eImage} 
                />


                <View style={styles.inviteCv}>

                        <View style={styles.sectioOne}>

                            <TextBold style={styles.eventH1} >
                                Event Invite
                            </TextBold> 
                            <TextSemibold  style={styles.eventH2} >
                                You have just been invited to West Africa Healthcare Investment 
                            </TextSemibold>

                        </View>

                        <View style={styles.sectioTwo}>
                            <TextBold style={styles.eventH1} >
                                {invitedetail.event_name}
                            </TextBold> 
                            <TextSemibold  style={styles.eventH2} >
                                {invitedetail.venue_name}
                            </TextSemibold>
                            <TextSemibold  style={styles.eventH3} >
                                {invitedetail.start_date} - {invitedetail.end_date}
                            </TextSemibold>
                        </View>


                </View>


                <View style={styles.ticInviteCv}>
                        <View style={styles.bline}  />

                        <View style={styles.inviteCv}>

                                <View style={styles.marginX}>

                                    <QRCode
                                        value={invitedetail.invitee_code}
                                        style={{ width:200, height: 200 }}
                                        size={200}
                                        logoBackgroundColor='transparent'
                                    />
                                </View>
                                <View style={styles.marginX}>
                                    <TextBold>
                                    {invitedetail.invitee_code}
                                    </TextBold>
                                </View>

                        </View>
                </View>


            </View>
        </View>

      <StatusBar style="auto" />        
    </SafeAreaView>
  )
}

export default Invitation