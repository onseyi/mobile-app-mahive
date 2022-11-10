import React, { useState, useEffect, useRef } from 'react'
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native'
import ActivityIndicator from '../components/ActivityIndicator'
import { useNavigation } from '@react-navigation/native';
import { colours } from '../constants'
import { Image } from 'react-native-expo-image-cache'
import { FontAwesome5 } from '@expo/vector-icons';
import { banEvent, eventban } from '../api/listings'
import Viewers from './Viewers';
import TextBold from '../constants/TextBold';
import axios from 'axios'

const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
};

const BannerCard = () => {

    const navigation = useNavigation();
    const [banner, setBanner] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)

    const getData = async () => {
        setIsLoading(true)
        await axios.get(banEvent)
            .then((response) => {
                if (!mountedRef.current) return null
                setBanner(response.data)
                setIsLoading(false)
                mountedRef.current = false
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
        <View>
            {isLoading ? (
                <ActivityIndicator visible={true} />
            ) :
                <FlatList
                    data={banner}
                    horizontal
                    listKey="slider-banner"
                    keyExtractor={item => item.id}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => {
                        return (
                            <View style={{ flex: 1, padding: 0 }} >
                                <View style={styles.bannerCover} >
                                    <TouchableOpacity
                                        onPress={() => navigation.navigate('EventDetails', { eventdetail: item })}
                                        style={styles.bannerAlign}
                                    >
                                        <Image
                                            uri={eventban + '/' + item.event_image}
                                            resizeMode="cover"
                                            style={styles.bannerSize}
                                        />
                                    </TouchableOpacity>

                                    <View
                                        style={styles.bannerTxt}
                                    >

                                        <View style={styles.bannerTxtWd}>
                                            <TextBold style={styles.bannerTxtSz}>
                                                {truncate(item.event_name, 21)}
                                            </TextBold>
                                        </View>


                                        <View style={styles.smallw}>
                                            {item?.events_attend.length > 0 ?
                                                <Viewers attendData={item.events_attend} sizeImages='small' />
                                                :
                                                <FontAwesome5 name="user-circle" size={20} color={colours.purple} />
                                            }
                                        </View>

                                    </View>

                                </View>
                            </View>
                        )
                    }}
                />
            }
        </View>
    )
}


const styles = StyleSheet.create({
    bannerCover: {
        backgroundColor: colours.white,
        width: 250,
        height: 240,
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
    bannerAlign: {
        justifyContent: 'center',
        alignItems: 'center'
    },
    bannerSize: {
        width: 235,
        height: 170,
        borderRadius: 18
    },
    bannerTxt: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 3
    },
    bannerTxtWd: {
        width: '70%'
    },
    smallw: {
        width: '30%',
        alignItems: 'flex-end'
    },
    bannerTxtSz: {
        fontSize: 12,
        textTransform: 'capitalize',
    },
    bkMark: {
        width: 17,
        height: 17,
        tintColor: colours.purple
    },

})

export default BannerCard
