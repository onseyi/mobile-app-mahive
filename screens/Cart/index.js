import React, { useContext, useEffect, useRef, useState } from 'react'
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, TouchableOpacity, FlatList, ActivityIndicator } from 'react-native'
import { Paystack } from 'react-native-paystack-webview';
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { colours } from '../../constants';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import AuthContext from '../../auth/context';
import { addTicket } from '../../api/listings';

const Cart = ({ navigation, route }) => {
    const { user } = useContext(AuthContext);
    const { ticketdata, selectedTickets, totalAmount } = route.params;
    const paystackWebViewRef = useRef();
    const [updatedArray, setUpdatedArray] = useState([])
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        for (let i = 0; i < selectedTickets.length; i++) {
            const element = selectedTickets[i];
            if (parseInt(element.quantity) > 1) {
                for (let i = 0; i < parseInt(element.quantity); i++) {
                    updatedArray.push(element)
                }
            }
            else {
                updatedArray.push(element)
            }
        }
        setUpdatedArray([...updatedArray])
    }, [])

    function makeid(length) {
        var result = '';
        var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for (var i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

    const insertTicketDetail = (res) => {
        setLoading(true)
        updatedArray.forEach((element, index) => {
            let form_data = new FormData()
            form_data.append('user_id', user?.user?.user_id)
            form_data.append('name', user?.user?.name)
            form_data.append('ticket_id', element.ticket_id)
            form_data.append('ticket_name', element.ticket_name)
            form_data.append('ticket_amount', element.ticket_amount)
            form_data.append('ticket_sold', element.ticket_sold)
            form_data.append('user_ticket_id', makeid(8))
            form_data.append('event_ticket_id', element.event_ticket_id)
            form_data.append('event_id', ticketdata.event_id)
            form_data.append('event_name', ticketdata.event_name)
            form_data.append('venue_name', ticketdata.venue_name)
            form_data.append('start_date', ticketdata.start_date)
            form_data.append('end_date', ticketdata.end_date)
            form_data.append('start_time', ticketdata.start_time)
            form_data.append('end_time', ticketdata.end_time)
            form_data.append('payment_message', 'Approved')
            form_data.append('payment_reference', res.reference)
            form_data.append('payment_status', 'success')
            form_data.append('transaction_id', res.transaction)

            var config = {
                method: "post",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "multipart/form-data",
                },
                body: form_data,
            };


            fetch(addTicket, config)
                .then((data) => data.json()).then((res) => {
                    if (index == updatedArray.length - 1) {
                        setLoading(false)
                        navigation.navigate('Confirmation')
                    }
                    console.log('data   ', res)
                })
                .catch((error) => {
                    console.log('error   ', error)
                    setLoading(false)
                })
        });
    }
    function renderTicketTypeHeader() {
        return (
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
                                    Checkout
                                </TextBold>
                            </View>

                            <View style={styles.w10} ></View>

                        </View>
                    </View>
                </View>

                <View style={styles.subTitle}>
                    <View style={styles.mainCover}>
                        <TextBold style={styles.eventH0}>
                            {ticketdata.event_name}
                        </TextBold>
                        <TextSemibold style={styles.eventH2}>
                            {ticketdata.venue_name}
                        </TextSemibold>
                        <TextSemibold style={styles.eventH3}>
                            {ticketdata.end_date}, {ticketdata.start_time} - {ticketdata.end_time}
                        </TextSemibold>
                    </View>
                </View>

            </View>
        )
    }


    function renderItem({ item }) {
        // { console.log('item    ', item) }
        return (
            <View style={styles.ticSec}>
                <View style={styles.mainCover}>

                    <View style={styles.tickInner}>
                        <View>
                            <TextBold style={styles.eventH0}>
                                {item.ticket_name}
                            </TextBold>
                            <TextSemibold style={styles.eventH2}>
                                N {item.ticket_amount}
                            </TextSemibold>
                            <TextSemibold style={styles.eventH3}>
                                {item.quantity}x E-ticket
                            </TextSemibold>
                        </View>
                        <View>
                            <View style={styles.num}>
                                <TextSemibold>{item.quantity}</TextSemibold>
                            </View>
                        </View>
                    </View>

                </View>
            </View>
        )
    }


    function renderPaynow() {
        return (
            <View>
                {/* Sub Total */}
                <View style={styles.ticSec}>
                    <View style={styles.mainCover}>

                        <View style={styles.tickInner1}>
                            <View >
                                <TextSemibold style={styles.eventH0a}>
                                    Sub Total:
                                </TextSemibold>
                            </View>
                            <View>
                                <TextSemibold style={styles.eventH1a}>
                                    N {totalAmount}
                                </TextSemibold>
                            </View>
                        </View>

                    </View>
                </View>

                {/* button */}
                <View style={styles.checkoutCv}>
                    <View style={styles.mainCover}>


                        <Paystack
                            // paystackKey="pk_test_2e02b41aa753fa2afb6eeb68a9e6ff6dfec56784"
                            paystackKey="pk_live_918d93d70929bb0a508e404b274afe7d2b636fa4"
                            billingEmail={user?.user?.email}
                            amount={totalAmount}
                            onCancel={(e) => {
                                // handle response here
                            }}
                            onSuccess={(res) => {
                                // handle response here
                                // console.log(res)
                                insertTicketDetail(res.transactionRef);
                            }}
                            ref={paystackWebViewRef}
                        />

                        <TouchableOpacity
                            style={styles.submitBtn}
                            onPress={() => paystackWebViewRef.current.startTransaction()}
                        >
                            <TextBold style={styles.fontColor}>Pay Now</TextBold>
                        </TouchableOpacity>


                    </View>
                </View>
            </View>
        )
    }


    return (
        <View style={styles.container}>
            {loading ?
                <ActivityIndicator size={'large'} color={colours.purple} style={styles.loading} />
                : null
            }
            {renderTicketTypeHeader()}

            <FlatList
                data={selectedTickets.filter((ticket) => ticket?.quantity > 0)}
                keyExtractor={item => item.id}
                renderItem={renderItem}
            />

            {renderPaynow()}


            <StatusBar style="auto" />
        </View>
    )
}

export default Cart

