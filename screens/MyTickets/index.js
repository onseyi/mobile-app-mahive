import React, { useState, useContext, useEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Text, Image, TouchableOpacity, FlatList, Platform } from 'react-native'
import { colours, images } from '../../constants';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { similarUserTicket, userban } from '../../api/listings';
import { AntDesign } from '@expo/vector-icons';
import { CountTicket } from '../../components';
import { usePreventScreenCapture } from 'expo-screen-capture';
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import styles from './styles';
import AuthContext from '../../auth/context';
import axios from 'axios'

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};

const MyTickets = ({navigation}) => {
    usePreventScreenCapture();

    const { user } = useContext(AuthContext);    
    const [myTicket, setMyticket] = useState([]);
    const mountedRef = useRef(true);

    const getData = () => {
        axios.get(similarUserTicket + user?.user?.user_id)
        .then((response) => {
            if (!mountedRef.current) return null
            setMyticket(response.data)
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
                        data = {myTicket}
                        listKey="user-ticket-list" 
                        showsVerticalScrollIndicator = {false}  
                        keyExtractor={item => item.event_id}
                        renderItem={({item}) => {
                            return (

                                <TouchableOpacity 
                                    onPress={() => navigation.navigate ('TicketList', {eventid: item.event_id})}
                                    style={styles.TicketCv} 
                                >
                                        <View  style={styles.ticketSec}>

                                            <View>
                                                <TextBold style={[styles.eventH1, styles.widH1]} >
                                                    { truncate(item.event_name, 27) }
                                                </TextBold>  

                                                <TextSemibold  style={styles.eventH2} >
                                                    {item.venue_name}
                                                </TextSemibold> 

                                                <TextSemibold  style={styles.eventH3} >
                                                    {item.start_date}
                                                </TextSemibold> 
                                            </View>

                                            <View>
                                                <TextRegular style={styles.numUser} >
                                                {/* {myTicket.length} */}
                                                <CountTicket etick={item.event_ticket_id} />
                                                </TextRegular>  
                                            </View>

                                        </View>

                                        <View style={styles.ticketSec1}>

                                            <View style={styles.TicBoxRight} />

                                            {Platform.OS === "android" ?  
                                                <Text style={styles.tline}> 
                                                - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 
                                                </Text>
                                            :
                                                <Text style={styles.tline}> 
                                                - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - 
                                                </Text>
                                            }
                                            <View style={styles.TicBoxLeft} />
                                    
                                        </View>

                                        <View  style={styles.ticketSec2}>
                                            <View>
                                                <TextSemibold  style={styles.eventH2a} >
                                                    ID #{item.event_ticket_id}
                                                </TextSemibold> 
                                                <TextSemibold  style={styles.eventH3} >
                                                    {item.start_time} - {item.end_time}
                                                </TextSemibold> 
                                            </View>
                                            <View>
                                                <AntDesign name="qrcode" size={30} color="black" />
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

export default MyTickets