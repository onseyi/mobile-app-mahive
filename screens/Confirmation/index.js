import React from 'react'
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, View, TouchableOpacity, Image } from 'react-native'
import { images } from '../../constants';
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons'; 
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import { colors } from 'react-native-swiper-flatlist/src/themes';

const Confirmation = ({navigation}) => {
  return (
    <SafeAreaView style={styles.container}>
        
                <Image 
                    source={images.msg}
                    style={{
                        width: 320,
                        height: 320,
                        marginBottom: 10
                    }}
                />

                <View
                    style={{
                        marginHorizontal: 20,
                        alignItems: 'center'
                    }}
                >

                    <TextBold style={styles.eventH1}>
                        Ticket Puchased!
                    </TextBold>
                    <TextSemibold style={styles.eventH2}>
                        Payment was successful and ticket has been successfully purchased.
                    </TextSemibold>
                    <TextSemibold style={styles.eventH3}>
                        Go to my tickets in your account to see your ticket.
                    </TextSemibold>
                </View>
                
                <View style={styles.checkoutCv}>

                        <TouchableOpacity 
                            style={styles.submitBtn}
                            onPress={()=> navigation.navigate("Home")}
                        >

                                <View style={styles.btnTxt}>
                                    <View>
                                            <TextBold style={styles.fontColor}>
                                                OK  
                                            </TextBold>
                                    </View>
                                </View>

                        </TouchableOpacity>
                </View>


            <StatusBar style="auto" /> 
    </SafeAreaView>
  )
}

export default Confirmation