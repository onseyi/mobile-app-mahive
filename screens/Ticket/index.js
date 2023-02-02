import React, { } from 'react'
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, Text, View, TouchableOpacity, FlatList, Platform } from 'react-native'
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { usePreventScreenCapture } from 'expo-screen-capture';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import QRCode from 'react-native-qrcode-svg';

const Ticket = ({navigation, route}) => {
    usePreventScreenCapture();
    const { ticket } = route.params;
    

    return (
        <SafeAreaView  style={styles.container}>

            <View style={styles.pHeader}>  
                <View style={styles.headerSec}>
                    <TouchableOpacity onPress={() => navigation.goBack()}  >
                        <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                    </TouchableOpacity>

                    <TextSemibold  style={styles.wTxt}>
                        Ticket
                    </TextSemibold>

                    <View></View>
                </View>
            </View>


            <FlatList 
            data = {ticket}
            listKey="get-user-ticket" 
            showsVerticalScrollIndicator = {false}  
            keyExtractor={item => item.id}
            renderItem={({item}) => {
                return (
                    <View style={styles.cover}>
                        <View style={styles.innerTicketCv}>
        
                            <View  style={styles.ticketSec}>
                                <View style={styles.marginX}>
                                    <TextBold style={styles.eventH1} >
                                        QR Code
                                    </TextBold> 
                                    <TextSemibold  style={styles.eventH2} >
                                        Scan this to verify event ticket.
                                    </TextSemibold> 
                                </View>
        
                                <View style={styles.marginX}>
                                    <TextBold style={styles.eventH1} >
                                        {item.event_name}
                                    </TextBold> 
                                    <TextSemibold  style={styles.eventH2} >
                                        {item.start_date} {item.start_time} - {item.end_time}
                                    </TextSemibold> 
                                </View>
        
                                <View style={styles.marginX}>
                                    <TextSemibold  style={styles.eventH2a} >
                                        Ticket Type: {item.ticket_name}
                                    </TextSemibold> 
                                    <TextSemibold  style={styles.eventH3} >
                                        Cost: {item.ticket_amount}
                                    </TextSemibold> 
                                </View>
        
        
                            </View>
                            
                            <View style={styles.ticketSec1}>
        
                                <View style={styles.TicBoxRight} />
                                {Platform.OS === "android" ?  
                                    <Text style={styles.tline}> 
                                    - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 
                                    </Text>
                                :
                                    <Text style={styles.tline}> 
                                     - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 
                                    </Text>
                                }
                                <View style={styles.TicBoxLeft} />
        
                            </View>
        
                            <View  style={styles.ticketSec2}>
        
                                <View style={styles.marginX}>
                                        <QRCode
                                            value={item.ticket_id}
                                            style={{ width:220, height: 220 }}
                                            size={220}
                                            logoBackgroundColor='transparent'
                                        />
                                </View>
                                <View style={styles.marginX}>
                                    <TextBold  style={styles.eventH2b} >
                                        {item.ticket_id}
                                    </TextBold>
                                </View>
        
                            </View>
                        </View>
                    </View>
    
                    )
            }}                    
            />

        <StatusBar style="auto" />  
        </SafeAreaView>
    )
}

export default Ticket

