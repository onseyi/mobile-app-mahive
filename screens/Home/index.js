import React, { useState, useEffect, useContext, useRef } from 'react'
import { StatusBar } from 'expo-status-bar';
import {View, TouchableOpacity, Image, FlatList, RefreshControl} from 'react-native'
import AuthContext from '../../auth/context';
import { icons } from '../../constants';
import styles from './styles';
import { RecentEvent, ArtistEvent, MoreEvent, MonthEvent, BannerCard, BanSlider } from '../../components'
import { moreEvent } from '../../api/listings'
import TextBold from '../../constants/TextBold';
import TextSemibold from '../../constants/TextSemibold';
import axios from 'axios'

const wait = (timeout) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
}

const Home = ({ navigation }) => {
    const { user, setUser } = useContext(AuthContext);
    const [eventData, setEvent] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const mountedRef = useRef(true)

    const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        wait(2000).then(() => setRefreshing(false));
      }, []);

    const getData = async () => {
        await axios.get(moreEvent)
            .then((response) => {
                if (!mountedRef.current) return null
                setEvent(response.data)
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



    function renderSearchBar() {
        return (
            <View style={styles.searchBarContain}>
                <View>
                    {user?.user?.name ?
                        <TextBold style={styles.szTxtC}>Welcome {user?.user?.name} !</TextBold>
                    :
                        <TextBold style={styles.szTxt}>Welcome Back !</TextBold>
                    }

                    <TextSemibold style={styles.szTxt1}>Find the lastest events near you.</TextSemibold>
                </View>
                <View>
                    <TouchableOpacity 
                        onPress={() => navigation.navigate('SearchItem')}
                        style={styles.searchBarCover1}
                    >
                        <Image
                            source={icons.search}
                            style={styles.sbarIcon}
                        />    
                    </TouchableOpacity>
                </View>
            </View>
        )
    }


    function renderSliderBanner() {
        return (
            <View style={styles.sliderBCover} >
                <View style={styles.sliderBInner}>
                    <BannerCard />
                </View>
            </View>
        )
    }


    function renderRecentEvent() {
        return (
            <View
                style={[styles.mainCover , styles.mTop]}
            >
                {/* --------- RecentEvent Title --------- */}
                <View style={styles.headCover}>
                    <TextBold style={styles.headTitle}>
                        Recent Events
                    </TextBold>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('RecentEventList')}
                    >
                        <TextSemibold style={styles.headAll}>
                            More
                        </TextSemibold>
                    </TouchableOpacity>
                </View>



                {/* --------- RecentEvent List --------- */}
                <RecentEvent />
            </View>
        )
    }


    function renderEventArtist() {
        return (
            <View
            >
                {/* --------- EventArtist Title --------- */}

                <View style={styles.mainCover}>
                    <View style={styles.headCover1} >
                        <TextBold style={styles.headTitle} >
                            Event By Artist
                        </TextBold>

                        <TouchableOpacity
                            onPress={() => navigation.navigate("ArtistList")}
                        >
                            <TextSemibold
                                style={styles.headAll}
                            >
                                More
                            </TextSemibold>
                        </TouchableOpacity>
                    </View>
                </View>



                <View style={styles.artistCv} >
                    <View style={styles.artistInner} >
                        <ArtistEvent />
                    </View>
                </View>
            </View>

        )
    }


    function renderMonthEvent() {
        return (
            <View style={styles.mainCover} >
                {/* --------- MonthEvent Title --------- */}
                <View style={styles.headCover1} >
                    <TextBold style={styles.headTitle}>
                        This Month Events
                    </TextBold>

                    <TouchableOpacity onPress={() => navigation.navigate('MonthEventList')} >
                        <TextSemibold style={styles.headAll}>
                            More
                        </TextSemibold>
                    </TouchableOpacity>
                </View>

                {/* --------- MonthEvent List --------- */}
                <MonthEvent />

            </View>
        )
    }


    function renderBanSlider() {
        return (
            <BanSlider />
        )
    }

    function renderHeaderTitle() {
        return (
            <View
                style={styles.mainCover}
            >
                {/* --------- MonthEvent Title --------- */}
                <View
                    style={styles.headCover}
                >
                    <TextBold
                        style={styles.headTitle}
                    >
                        More Events
                    </TextBold>

                    <TouchableOpacity
                        onPress={() => navigation.navigate('RecentEventList')}
                    >
                        <TextSemibold
                            style={styles.headAll}
                        >
                            More
                        </TextSemibold>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }

    return (
        <View style={styles.container} >

            <FlatList
                data={eventData}
                keyExtractor={item => item.id}
                keyboardDismissMode='on-drag'
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <View>
                        {/* --------- Search Bar --------- */}
                        {renderSearchBar()}

                        {/* --------- Slider Banner  --------- */}
                        {renderSliderBanner()}

                        {/* --------- Recent Event  --------- */}
                        {renderRecentEvent()}

                        {/* --------- Event with Artist  --------- */}
                        {renderEventArtist()}

                        {/* --------- Month Event  --------- */}
                        {renderMonthEvent()}

                        {/* --------- Slider Banner --------- */}
                        {renderBanSlider()}

                        {/* --------- Header Title  --------- */}
                        {renderHeaderTitle()}
                    </View>
                }
                renderItem={({ item }) => {
                    return (
                        <MoreEvent
                            mItem={item}
                            onPress={() => navigation.navigate('EventDetails', { eventdetail: item })}
                        />
                    )
                }}
                ListFooterComponent={
                    <View
                        style={{ marginBottom: 50 }}
                    />
                }
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            />

            <StatusBar style="auto" />
        </View>
    )
}

export default Home




