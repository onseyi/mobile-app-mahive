import React, { useState, useEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, FlatList, TouchableOpacity, TextInput, Image } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { CardDetail } from '../../ecard'
import { colours, icons } from '../../constants';
import { loadArtist, artistban } from '../../api/listings'
import { MaterialIcons } from '@expo/vector-icons';
import TextBold from '../../constants/TextBold';
import axios from 'axios'

const ArtistList = ({ navigation }) => {
    const [artistData, setArtist] = useState([]);
    const [masterData, setMasterData] = useState([])
    const [currentPage, setCurrentPage] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)
    const [searchText, setSearchText] = useState('')


    const getData = async () => {
        setIsLoading(true)
        await axios.get(loadArtist + currentPage)
            .then((response) => {
                if (!mountedRef.current) {
                    if (currentPage > 1) {
                        setArtist([...artistData, ...response.data.data])
                        setMasterData([...masterData, ...response.data.data])
                        setIsLoading(false)
                        return
                    }
                    return null
                }
                setArtist([...artistData, ...response.data.data])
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
                const itemData = item.artist_name ? item.artist_name.toUpperCase() : ''.toUpperCase();
                const textData = searchText.toUpperCase();
                return itemData.indexOf(textData) > -1;
            })
            setArtist(newDataSearchText)
        }
        else {
            setArtist(masterData)
        }
    }, [masterData, searchText])

    const renderItem = ({ item }) => {
        return (
            <TouchableOpacity
                onPress={() => navigation.navigate('ArtistDetails', { artistdetail: item })}
            >
                <CardDetail
                    host={artistban}
                    eimage={item.artist_image}
                    title={item.artist_name}
                    subtitle={item.artist_category}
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
                                    Find Event by Artist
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
                            placeholder='Search for artist'
                            onChangeText={(text) => setSearchText(text)}
                        />
                    </View>
                </View>


            </View>
            
                <FlatList
                    data={artistData}
                    keyExtractor={item => item.id}
                    renderItem={renderItem}
                    ListFooterComponent={renderLoader}
                    onMomentumScrollEnd={LoadMoreItem}
                />

            <StatusBar style="auto" />
        </View>
    )

}

export default ArtistList
