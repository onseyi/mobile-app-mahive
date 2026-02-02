import React from 'react'
import { StyleSheet, View } from 'react-native'
import { Feather, Entypo } from '@expo/vector-icons';
import { colours } from '../constants';
import  { eventban }  from '../api/listings'
import { Image } from 'react-native-expo-image-cache'
import TextBold from '../constants/TextBold';
import TextSemibold from '../constants/TextSemibold';


function convertMonth(edate){
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const parts = edate.split(' ');
    const monthIndex = monthNames.findIndex(month => month === parts[0]);
    return monthNames[monthIndex];
}

function convertDate(edate) {
    const parts = edate.split(' ');
    return parts[1];
}

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};

const CardItem = ({ eimage, title, subtitle, day, month, stime, etime, sticket}) => {
  return (
    <View style={styles.eventCover}>

        <View>
            {/* --------- Image --------- */}
            <Image 
                // source={{ uri: hosturl.eventban + '/' + eimage }}
                uri = {eventban + '/' + eimage}
                resizeMode="cover"
                style={styles.eventImage}
            />  

            {/* --------- Ticket And Data --------- */}
            <View style={styles.showDate}>
                <TextBold  style={styles.dayTxt}>
                    { convertDate(day) }
                </TextBold>
                <TextBold style={styles.monthTxt}>
                    { convertMonth(month) }
                </TextBold>
            </View>

            { sticket == 'active' &&
                <View  style={styles.ticIcon} >
                    <Entypo name="ticket" size={15} color="white" />
                </View>
            }            
        </View>


        <View style={styles.eventInfo}>

                <TextBold style={styles.eventH1} >
                    { truncate(title, 27) }
                </TextBold>  

 
                { subtitle == "none" &&
                    <TextSemibold  style={styles.eventH2} >
                        Virtual
                    </TextSemibold>   
                }

                { subtitle != "none" &&
                    <TextSemibold  style={styles.eventH2} >
                        { subtitle }
                    </TextSemibold>  
                }

                <View style={styles.timer}>
                    <Feather name="clock" size={11} color={colours.purple} style={{ marginRight: 8 }}/> 
                    
                    <TextSemibold style={styles.eventH3}>
                        { stime }  - { etime } 
                    </TextSemibold>
                </View>

        </View>

    </View>
  )
}

export default CardItem

const styles = StyleSheet.create({
    eventCover:{
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 10,
        borderRadius: 10        
    },
    eventImage:{
        width:100,
        height:85,
        borderRadius: 10
    },
    eventInfo:{
        width:'80%',
        paddingHorizontal: 20
    },
    ticIcon:{
        position: 'absolute',
        bottom: 8,
        right: 7,
        width: 25,
        height: 25,
        borderRadius: 5,
        backgroundColor: 'rgba(37, 176, 84, 0.6)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    eventH1:{
        fontSize: 14,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    eventH2:{
        fontSize: 12,
        textTransform: 'capitalize',
        color: colours.gray2
    },
    eventH3:{
        fontSize: 10,
        color: colours.purple,
        textTransform: 'uppercase',
    },
    timer:{
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },

    showDate:{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 40,
        height: 40,
        borderTopLeftRadius: 8,
        borderBottomRightRadius: 10,
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    monthTxt:{
        fontSize: 8,
        textTransform: 'uppercase',
        color: colours.darkPurple,
        margin: 0
    },
    dayTxt:{
        fontSize: 13,
        color: colours.purple      
    },
    aTxt:{
        fontSize: 9,
        textTransform: 'capitalize',
        color: colours.darkPurple
    },
    timer:{
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center'
    },
})