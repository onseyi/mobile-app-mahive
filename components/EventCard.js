import React from 'react'
import { View, StyleSheet, TouchableOpacity } from 'react-native'
import { Image } from 'react-native-expo-image-cache'
import { colours } from '../constants'
import  { eventban }  from '../api/listings'
import { FontAwesome5 } from '@expo/vector-icons';
import Viewers from './Viewers'
import TextSemibold from '../constants/TextSemibold';

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};


const EventCard = ({containerStyle, bannerItem, onPress}) => {

    return (
        <View
            style={{
                flex:1,
                ...containerStyle
            }}
        >
                <View style={styles.bannerCover}>
                    <TouchableOpacity
                        onPress={onPress}
                        style={styles.bannerAlign}
                    >
                        <Image 
                            uri = { eventban + '/' + bannerItem.event_image }
                            resizeMode="cover"
                            style={styles.bannerSize}
                        />
                    </TouchableOpacity>

                    <View
                        style={styles.bannerTxt}                   
                    >

                        <View style={styles.bannerTxtWd}>
                            <TextSemibold
                                style={styles.bannerTxtSz}
                            >
                                { truncate(bannerItem.event_name, 15) }
                            </TextSemibold>
                        </View>


                        <View  style={styles.smallw}>
                            {bannerItem?.events_attend.length > 0 ? 
                                <Viewers attendData={bannerItem.events_attend} sizeImages='small'/>
                                :
                                <FontAwesome5 name="user-circle" size={20} color={colours.purple} />
                            }
                        </View>

                    </View>
                </View>
        
        </View>
    )
}


const styles = StyleSheet.create({
    bannerCover:{
        backgroundColor: colours.white,
        width: 210,
        height: 205,
        padding: 10,
        margin: 15,
        borderRadius: 20,
        marginRight: 10,
        shadowColor: colours.gray9,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.8,
        shadowRadius: 12,
        elevation: 8
    },
    bannerAlign:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    bannerSize:{
        width: 190,
        height: 140,
        borderRadius: 18
    },
    bannerTxt:{
        flex:1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginHorizontal: 3
    },
    bannerTxtWd:{
        width: '65%' 
    },
    bannerTxtSz:{
        fontSize: 12,
        textTransform: 'capitalize',
    },
    bkMark:{
        width:17,
        height:17,
        tintColor: colours.purple
    },
    smallw:{
        width: '30%', 
        alignItems:'flex-end'
    },
})

export default EventCard
