import React from 'react'
import { StyleSheet, Text, View, FlatList } from 'react-native'
import { colours } from '../constants';
import { MaterialIcons } from '@expo/vector-icons';
import TextBold from '../constants/TextBold';
import TextSemibold from '../constants/TextSemibold';
import TextRegular from '../constants/TextRegular';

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

const MoreDate = ({tourData}) => {
  return (
    <View>
        <FlatList
            data = {tourData}
            horizontal
            listKey="more-date"  
            keyExtractor={item => item.id}
            showsHorizontalScrollIndicator = {false}  
            renderItem={({item}) => {
                return (
                                <View style={styles.dateCv} >
                                    <View
                                        style={styles.dateInner}
                                    >
                                        <View
                                            style={styles.dateSec}
                                        >
                                                    <View style={styles.showDate}>
                                                        <TextBold  style={styles.dayTxt}>
                                                            { convertDate(item.start_date) }
                                                        </TextBold>
                                                        <TextBold style={styles.monthTxt}>
                                                            { convertMonth(item.start_date) }
                                                        </TextBold>
                                                    </View>
                                        </View>
                                        <View
                                            style={styles.dateSec1}
                                        >
                                            <TextSemibold style={styles.infoTxt}  >
                                                {item.end_date} 
                                            </TextSemibold>
                                            <TextSemibold style={styles.infoSub}>
                                                {item.start_time} - {item.end_time}
                                            </TextSemibold>
                                        </View>
                                    </View>
                                    
                                </View>





                )
            }}
        />

    </View>
  )
}

export default MoreDate

const styles = StyleSheet.create({
    dateCv:{
        backgroundColor: colours.lightPurple,
        height: 65,
        width: 230,
        marginVertical: 15,
        borderRadius: 10,
        marginRight: 20
    },
    dateInner:{
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: '100%'
    },
    dateSec:{
        justifyContent: 'center',
        alignItems: 'center',
        width: '30%',
        backgroundColor: colours.white,
        borderBottomLeftRadius: 10,
        borderTopLeftRadius: 10,
        borderBottomColor: colours.lightPurple,
        borderBottomWidth: 2,
        borderLeftColor: colours.lightPurple,
        borderLeftWidth: 2,
        borderTopColor: colours.lightPurple,
        borderTopWidth: 2,
    },
    dateSec1:{
        justifyContent: 'center',
        marginLeft: 12,
        width: '70%',
    },
    infoTxt:{
        fontSize: 14,
        color: colours.purple        
    },
    infoSub:{
        fontSize: 12,
        color: colours.gray5
    },
    showDate:{
        width: 40,
        height: 40,
        borderTopLeftRadius: 8,
        borderBottomRightRadius: 10,
        backgroundColor: colours.white,
        justifyContent: 'center',
        alignItems: 'center'
    },
    monthTxt:{
        fontSize: 10,
        textTransform: 'uppercase',
        color: colours.darkPurple,
        margin: 0
    },
    dayTxt:{
        fontSize: 16,
        color: colours.purple      
    },
})