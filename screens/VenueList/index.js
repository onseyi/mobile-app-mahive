import React, { useState, useEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, FlatList, TouchableOpacity, Image, TextInput } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { MaterialIcons } from '@expo/vector-icons';
import { CardDetail } from '../../ecard'
import { colours, icons } from '../../constants';
import { loadVenueCat, venueban } from '../../api/listings'
import TextBold from '../../constants/TextBold';
import axios from 'axios'

const VenueList = ({ navigation, route }) => {

    const { venuelist } = route.params;

    const [venueData, setVenue] = useState([]);
    const [masterData, setMasterData] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [searchText, setSearchText] = useState('')
    const mountedRef = useRef(true)

    const getData = async () => {
        setIsLoading(true)
        await axios.get(loadVenueCat + venuelist.category_id + '&page=' + currentPage)
            .then((response) => {
                if (!mountedRef.current) {
                    if (currentPage > 1) {
                        setVenue([...venueData, ...response.data.data])
                        setMasterData([...masterData, ...response.data.data])
                        setIsLoading(false)
                        return
                    }
                    return null
                }
                setVenue([...venueData, ...response.data.data])
                setMasterData([...masterData, ...response.data.data])
                setIsLoading(false)
                mountedRef.current = false
            })
            .catch((error) => { console.log(error) });
    }

    useEffect(() => {
        getData();
        return () => {
            mountedRef.current = false
        }
    }, [currentPage]);

    useEffect(() => {
        if (searchText) {
            var newDataSearchText = masterData.filter((item) => {
                const itemData = item.venue_name ? item.venue_name.toUpperCase() : ''.toUpperCase();
                const textData = searchText.toUpperCase();
                return itemData.indexOf(textData) > -1;
            })
            setVenue(newDataSearchText)
        }
        else {
            setVenue(masterData)
        }
    }, [masterData, searchText])

    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity
                onPress={() => navigation.navigate('VenueDetails', { venuedetail: item })}
            >
                <CardDetail
                    host={venueban}
                    eimage={item.venue_image}
                    title={item.venue_name}
                    subtitle={item.venue_address}
                />
            </TouchableOpacity>
        )
    }

    const renderLoader = () => {
        return (
            isLoading ?
                <View style={styles.sLoader}>
                    <ActivityIndicator visible={true} />
                </View> : null
        )
    }

    const LoadMoreItem = () => {
        setCurrentPage(currentPage + 1);
    }


    return (
        <View style={styles.container}>

            <View>
                <View
                    style={styles.headList}
                >
                    <View style={styles.mainCover}>
                        <View style={styles.headInner}>

                            <TouchableOpacity
                                onPress={() => navigation.goBack()}
                                style={styles.w10}
                            >
                                <MaterialIcons name="keyboard-arrow-left" size={28} color={colours.darkPurple} />
                            </TouchableOpacity>

                            <View
                                style={styles.w80}
                            >
                                <TextBold
                                    style={styles.headTxt}
                                >
                                    {venuelist.venue_category}
                                </TextBold>
                            </View>

                            <View style={styles.w10} ></View>

                        </View>
                    </View>
                </View>


                <View style={styles.bgColorInner} >
                    <View style={styles.searchBarCover} >
                        <Image
                            source={icons.search}
                            style={styles.sbarIcon}
                        />
                        <TextInput
                            style={styles.mleft}
                            placeholderTextColor={colours.gray1}
                            // value={search}
                            placeholder='Search for venue'
                            onChangeText={(text) => setSearchText(text)}
                        />
                    </View>
                </View>
            </View>

                <FlatList
                    data={venueData}
                    listKey="venue-list-load"
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
                    ListFooterComponent={renderLoader}
                    // onEndReached={({ distanceFromEnd }) => {
                    //     if (distanceFromEnd < 0) return;
                    //     LoadMoreItem()
                    // }}
                    onMomentumScrollEnd={LoadMoreItem}
                // onEndReachedThreshold={0}
                />



            <StatusBar style="auto" />
        </View>
    )
}

export default VenueList
