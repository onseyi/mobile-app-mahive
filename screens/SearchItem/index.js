import React, { useState, useEffect, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, SafeAreaView, TouchableOpacity, TextInput, FlatList } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import { MaterialIcons } from '@expo/vector-icons';
import { colours, icons } from '../../constants';
import { CardItem } from '../../ecard';
import { eventList } from '../../constants/dummyData';
import styles from './styles';
import { allSearchEevent } from '../../api/listings';
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import axios from 'axios';

const SearchItem = ({ navigation }) => {
    const [filterdData, setfilterdData] = useState([]);
    const [masterData, setmasterData] = useState([]);
    const [search, setsearch] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const mountedRef = useRef(true)
    const [selectedCategory, setSelectedCategory] = useState('')
    const [selectedCity, setSelectedCity] = useState('')

    const city = ["Abia", "Abuja", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "Gombe", "Imo", "Jigawa", "Kaduna", "kano", "Kastina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nassarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba", "Yobe", "Zanfara"];

    const fetchPosts = () => {
        setIsLoading(true)
        axios.get(allSearchEevent)
            .then((response) => response.data)
            .then((responseJson) => {
                if (!mountedRef.current) return null
                setfilterdData(responseJson);
                setmasterData(responseJson);
                setIsLoading(false)
                mountedRef.current = false
            }).catch((error) => {
                console.error(error)
            })
    }


    useEffect(() => {
        fetchPosts();
        return () => {
            mountedRef.current = false
        }
    }, [])

    function getUniqueListBy(arr, key) {
        return [...new Map(arr.map(item => [item[key], item])).values()]
    }

    useEffect(() => {
        if (search || selectedCategory || selectedCity) {
            var newDataSearchText = [];
            var newDataSearchCategory = [];
            var newDataCity = [];
            var combinedSearch = [];
            var finalResult = [];
            if (search) {
                newDataSearchText = masterData.filter((item) => {
                    const itemData = item.event_name ? item.event_name.toUpperCase() : ''.toUpperCase();
                    const textData = search.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                })
            }
            if (selectedCategory) {
                newDataSearchCategory = masterData.filter((item) => {
                    const itemData = item.category_name ? item.category_name.toUpperCase() : ''.toUpperCase();
                    const textData = selectedCategory.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                })
            }
            if (selectedCity) {
                newDataCity = masterData.filter((item) => {
                    const itemData = item.event_state ? item.event_state.toUpperCase() : ''.toUpperCase();
                    const textData = selectedCity.toUpperCase();
                    return itemData.indexOf(textData) > -1;
                })
            }
            if (selectedCategory && selectedCity) {
                combinedSearch = masterData.filter(obj => obj.category_name.toUpperCase() == selectedCategory.toUpperCase() && obj.event_state.toUpperCase() == selectedCity.toUpperCase())
                combinedSearch = combinedSearch.filter(obj => obj.event_name.toUpperCase().includes(search.toUpperCase()))
                finalResult = combinedSearch
            }
            else {
                finalResult = newDataSearchText.concat(newDataSearchCategory, newDataCity)
            }
            setfilterdData(getUniqueListBy(finalResult, 'id'));
        } else {
            setfilterdData(masterData);
        }
    }, [selectedCategory, search, selectedCity])

    const ItemView = ({ item }) => {
        return (
            <TouchableOpacity
                onPress={() => navigation.navigate('EventDetails', { eventdetail: item })}
            >
                <CardItem
                    eimage={item.event_image}
                    title={item.event_name}
                    subtitle={item.venue_name}
                    day={item.start_date}
                    month={item.start_date}
                    stime={item.start_time}
                    etime={item.end_time}
                    sticket={item.ticket_statue}
                />
            </TouchableOpacity>
        )
    }


    const ItemSeparatorView = () => {
        return (
            <View style={styles.dline} />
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

    return (
        <View style={styles.container}>

            <View style={styles.headInnerCv}>
                <View style={styles.headInner}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                    >
                        <MaterialIcons name="keyboard-arrow-left" size={23} color={colours.darkPurple} />
                    </TouchableOpacity>

                    <View>
                        <TextBold style={styles.modalTitle}>
                            Filter Search
                        </TextBold>
                    </View>

                </View>
            </View>


            <View style={styles.searchCv}>

                <TextSemibold style={styles.modalFont}>
                    Category
                </TextSemibold>

                <View>
                    <FlatList
                        data={eventList}
                        horizontal
                        listKey="category-event"
                        keyExtractor={item => item.id}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }) => {
                            return (
                                <View>
                                    <TouchableOpacity
                                        style={styles.searchTag}
                                        onPress={() => setSelectedCategory(item.event_category)}
                                    >
                                        <TextSemibold style={styles.tagTxt}>{item.event_category}</TextSemibold>
                                    </TouchableOpacity>
                                </View>
                            )
                        }}
                    />
                </View>

                <TextSemibold style={styles.modalFont}>
                    Location
                </TextSemibold>

                <View>
                    <FlatList
                        data={city}
                        horizontal
                        keyExtractor={item => item}
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }) => {
                            return (
                                <View>
                                    <TouchableOpacity
                                        style={styles.searchTag}
                                        onPress={() => setSelectedCity(item)}
                                    >
                                        <TextSemibold style={styles.tagTxt}>{item}</TextSemibold>
                                    </TouchableOpacity>
                                </View>
                            )
                        }}
                    />
                </View>


                <TextSemibold style={styles.modalFont}>
                    Search
                </TextSemibold>


                {/* --------- Search Input --------- */}
                <View style={styles.searchBarCover1} >
                    <Image
                        source={icons.search}
                        style={styles.sbarIcon}
                    />
                    <TextInput
                        style={styles.mleft}
                        placeholderTextColor={colours.gray1}
                        value={search}
                        placeholder='Search for event'
                        onChangeText={(text) => setsearch(text)}
                    />
                </View>


                <FlatList
                    data={filterdData}
                    keyExtractor={item => item.id}
                    showsVerticalScrollIndicator={false}
                    ItemSeparatorComponent={ItemSeparatorView}
                    renderItem={ItemView}
                    ListFooterComponent={renderLoader}
                />
            </View>


            <StatusBar style="auto" />
        </View>
    )
}

export default SearchItem