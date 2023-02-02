import React, { useState, useContext, useEffect, useRef} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, TouchableOpacity, FlatList } from 'react-native'
import { colours, images } from '../../constants';
import { MaterialIcons, MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';
import { usePreventScreenCapture } from 'expo-screen-capture';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import { findUserTicket, userban } from '../../api/listings';
import styles from './styles';
import AuthContext from '../../auth/context';
import axios from 'axios'

const TicketList = ({navigation, route}) => {
    usePreventScreenCapture();
    const { user } = useContext(AuthContext);    
    const { eventid } = route.params;
    const [eTicket, setEticket] = useState([]);
    const mountedRef = useRef(true);

    const getData = () => {
        axios.get(findUserTicket + user?.user?.user_id +'/'+ eventid)
        .then((response) => {
            if (!mountedRef.current) return null
            setEticket(response.data)
        })
        .catch(error => { 
            if (!mountedRef.current) return null
            console.log(error) 
        });
    }

    useEffect(() => {
        getData();
        return () => {
            mountedRef.current = false
        }  
    }, []);


  return (
    <View  style={styles.container}>
        <View style={styles.pHeader}>  
            <View style={styles.headerSec}>
                <TouchableOpacity onPress={() => navigation.goBack()}  >
                    <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                </TouchableOpacity>

                <TextSemibold  style={styles.wTxt}>
                    My Tickets
                </TextSemibold>

                <Image 
                  source={{ uri: userban + '/' + user?.user?.user_image }} 
                  style={styles.usrSz}
                />

            </View>
        </View>

        <View style={styles.subTitle}>
            <TextSemibold  style={styles.sTxt}>
                Tickets List
            </TextSemibold>

            <MaterialCommunityIcons name="ticket-confirmation-outline" size={22} color={colours.purple} />
        </View>



        <FlatList 
            data = {eTicket}
            listKey="eticket-user-list" 
            showsVerticalScrollIndicator = {false}  
            keyExtractor={item => item.id}
            renderItem={({item}) => {
                return (
                    <TouchableOpacity 
                        style={styles.TicketCv}
                        onPress={() => navigation.navigate ('Ticket', {ticket: [item]})}
                    >
                        <View style={styles.ticketSec}>
                            <View style={styles.widH1}>
                                    <TextBold style={styles.eventH1} >
                                        {item.event_name}
                                    </TextBold>  
        
                                    <TextSemibold  style={styles.eventH2} >
                                        {item.venue_name}
                                    </TextSemibold> 
        
                                    <TextSemibold  style={styles.eventH3} >
                                        {item.ticket_name} - {item.ticket_amount}
                                    </TextSemibold> 
        
                                    <View style={{ position: 'absolute',  top:0, left: 200}}>
                                        <View>
                                            <View style={styles.TicBoxRight} />
                                        </View>
                                        <View style={styles.rline} />
                                        <View>
                                            <View style={styles.TicBoxLeft} />
                                        </View>
                                    </View>
                            </View>
                            <View>
                                <AntDesign name="qrcode" size={35} color="black" />
                            </View>
                        </View>
                    </TouchableOpacity>
                )
            }}
        />





      <StatusBar style="auto" />  
    </View>
  )
}

export default TicketList