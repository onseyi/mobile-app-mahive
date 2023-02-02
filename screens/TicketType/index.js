import React, { useState, useContext, useEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, TouchableOpacity, Pressable, FlatList } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import SelectDropdown from 'react-native-select-dropdown'
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { colours } from '../../constants';
import { getEventTicket, numTicketType } from '../../api/listings';
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import AuthContext from '../../auth/context';
import axios from 'axios'


const TicketType = ({ navigation, route }) => {
    const number = ["0","1", "2", "3"];
    const { user } = useContext(AuthContext);
    const { idevent } = route.params;
    const [ticketList, setTicketlist] = useState([]);
    const [subTotal, setSubTotal] = useState(0)
    const mountedRef = useRef(true)
    const [quatity, setQuatity] = useState('');
    const [isLoading, setIsLoading] = useState(false);
  
    const getData = () => {
        setIsLoading(true)
        axios.all([
            axios.get(getEventTicket + idevent.event_id),
           ])
           .then(responseArr => {
                if (!mountedRef.current) return null
                setTicketlist(responseArr[0].data);
                setIsLoading(false)
           })
           .catch(error => { 
                if (!mountedRef.current) return null    
                console.log(error.responseArr) 
            });
    }

    useEffect(() => {
        getData();
        return () => {
            mountedRef.current = false
        }
    }, []);

    var clonedArray = ticketList

    function renderCheckout() {
        return (
            <View>
                <View style={[styles.ticSec, styles.topLine]}>
                    <View style={styles.mainCover}>
                        <View style={styles.tickInner}>
                            <View>
                                <TextSemibold style={styles.eventH0}>
                                    Sub Total:
                                </TextSemibold>
                            </View>
                            <View>
                                <TextSemibold style={styles.eventH1a}>
                                    N {subTotal}
                                </TextSemibold>
                            </View>
                        </View>
                    </View>
                </View>

                <View style={styles.checkoutCv}>
                    <View style={styles.mainCover}>
                        <TouchableOpacity
                            style={styles.submitBtn}
                            onPress={
                                user?.user?.user_id ?
                                    () => navigation.navigate("Cart", { ticketdata: idevent, selectedTickets: clonedArray.filter((e) => e.quantity > 0), totalAmount: subTotal }) :
                                    () => navigation.navigate("Login")
                            }
                        >
                            <TextBold style={styles.fontColor}>Checkout</TextBold>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        )
    }

    const calculateTotal = (quantity, item) => {
        clonedArray = ticketList
        var totalAmount = 0
        clonedArray.forEach(element => {
            if (item == element) {
                element.quantity = quantity
                totalAmount = totalAmount + (quantity * item.ticket_amount)
            }
            else {
                if (element?.quantity)
                    totalAmount = totalAmount + (element.quantity * element.ticket_amount)
            }
        });
        setSubTotal(totalAmount)
    }

    return (
        <View style={styles.container}>

                    <View>
                        <View style={styles.headList} >
                            <View style={styles.mainCover}>
                                <View style={styles.headInner}>

                                    <TouchableOpacity
                                        onPress={() => navigation.goBack()}
                                        style={styles.w10}
                                    >
                                        <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                                    </TouchableOpacity>


                                    <View style={styles.w80} >
                                        <TextBold style={styles.headTxt} >
                                            Ticket Type
                                        </TextBold>
                                    </View>

                                    <View style={styles.w10} ></View>

                                </View>
                            </View>
                        </View>

                        <View style={styles.subTitle}>
                            <View style={styles.mainCover}>
                                <TextBold style={styles.eventH0}>
                                    {idevent.event_name}
                                </TextBold>
                                <TextSemibold style={styles.eventH2}>
                                    {idevent.venue_name}
                                </TextSemibold>
                                <TextSemibold style={styles.eventH3}>
                                    {idevent.end_date}, {idevent.start_time} - {idevent.end_time}
                                </TextSemibold>
                            </View>
                        </View>
                    </View>
                    { isLoading ? 
                    
                        <ActivityIndicator visible={true} />

                        :

                        <FlatList
                            data={ticketList}
                            listKey="event-ticket-list"
                            keyExtractor={item => item.id}
                            renderItem={({ item }) => {
                                return (
                                    <View style={styles.ticSec}>
                                        <View style={styles.mainCover}>

                                                    <View style={styles.tickInner} >

                                                        <View>
                                                            <TextSemibold style={styles.eventH0}>{item.ticket_name}</TextSemibold>
                                                            <TextSemibold style={styles.eventH2}>{item.ticket_amount}</TextSemibold>
                                                            <TextSemibold style={styles.eventH3}>
                                                                Ticket Sale end on Jan, 23, 2020
                                                            </TextSemibold>
                                                            <TextRegular style={styles.eventH3}>
                                                                This ticket will give you access to the event.
                                                            </TextRegular>
                                                        </View>
            
                                                        <View>
                                                            {/* <View>
                                                                <TextSemibold>{item.ticket_sold}</TextSemibold>
                                                                <TextSemibold>{item.user_sold_ticket}</TextSemibold>
                                                                <TextSemibold>{parseInt(item.ticket_sold) }</TextSemibold>
                                                                <TextSemibold>{parseInt(item.ticket_sold) + parseInt(1)}</TextSemibold>
                                                            </View> */}


                                                            {parseInt(item.ticket_sold) <= parseInt(item.user_sold_ticket)  ? 
                                                                <View style={styles.soldOut}>
                                                                    <TextBold style={styles.txtRed}>SOLD</TextBold>
                                                                    <TextBold style={styles.txtRed}>OUT</TextBold>
                                                                </View>
                                                            :
                                                                <View>
                                                                    {user?.user?.user_id ?
                                                                        <SelectDropdown
                                                                            // data={ Array.from({length: item.ticket_sold}, (value, index) => index+1)  }
                                                                            data={ number }
                                                                            defaultButtonText='0'
                                                                            dropdownOverlayColor="transparent"
                                                                            dropdownStyle={styles.dropdownSty}
                                                                            buttonStyle={styles.dropdownBtn}
                                                                            onSelect={(selectedItem) => {
                                                                                setQuatity(selectedItem)
                                                                                calculateTotal(selectedItem, item)
                                                                            }}
                                                                        />
                                                                        :
                                                                        <Pressable
                                                                            style={styles.num}
                                                                            onPress={() => navigation.navigate("Login")}
                                                                        >
                                                                            <TextSemibold>0</TextSemibold>
                                                                        </Pressable>
                                                                    }
                                                                </View>
                                                            }

                                                        </View>
                                                        
                                                    </View>
                                            
                                        </View>
                                    </View>
                                )
                            }}
                        />

                    }


            {/* ------ Check Out------ */}
            {renderCheckout()}
            <StatusBar style="auto" />
        </View>
    )
}

export default TicketType

