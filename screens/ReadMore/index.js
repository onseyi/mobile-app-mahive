import React from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native'
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { colours } from '../../constants';
import TextRegular from '../../constants/TextRegular';
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';

function capitalize(str){
    return str.charAt(0).toUpperCase() + str.slice(1);
}

const ReadMore = ({navigation, route}) => {
    const { desmore } = route.params; 
    
  return (
    <View style={styles.container}>
            <View>
                <View style={styles.headList} >
                    <View style={styles.mainCover}>
                        <View style={styles.headInner}>

                                <TouchableOpacity
                                    onPress={() => navigation.goBack()}  
                                >
                                    <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                                </TouchableOpacity>


                                <View />

                                <View />

                        </View>
                    </View>
                </View>

                <View style={styles.mTitle}>

                            <TextBold style={styles.eventH0}>
                                {desmore.event_name}
                            </TextBold>
                </View>

                <View style={styles.subTitle}>
                    <View style={styles.mainCover}>
                            <TextSemibold style={styles.eventH2}>
                                {desmore.venue_name}
                            </TextSemibold>
                            <TextSemibold style={styles.eventH3}>
                                {desmore.venue_address}
                            </TextSemibold>
                            <TextSemibold style={styles.eventH3a}>
                                {desmore.end_date}, {desmore.start_time} - {desmore.end_time}
                            </TextSemibold>
                    </View>
                </View>
            </View>



            <View style={styles.decSection}>
                <View style={styles.mainCover1}>
                    <TextRegular style={styles.eventDes} >
                        { capitalize(desmore.event_description) }
                    </TextRegular>
                </View>
            </View>

        <StatusBar style="auto" /> 
    </View>
  )
}

export default ReadMore