import React, {useRef, useState, useEffect} from 'react'
import { StatusBar } from 'expo-status-bar';
import { View, Image, TouchableOpacity, Animated, FlatList, Platform } from 'react-native'
import ActivityIndicator from '../../components/ActivityIndicator';
import styles from './styles';
import { CardItem } from '../../ecard'
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import { colours, icons } from '../../constants';
import  { findEventByArt, artistban }  from '../../api/listings'
import TextSemibold from '../../constants/TextSemibold';
import TextBold from '../../constants/TextBold';
import axios from 'axios'


const ArtistDetails = ( {navigation, route} ) => {

    const { artistdetail } = route.params;
    const [isLoading, setIsLoading] = useState(false);
    const [eventData, setEvent] = useState([]);
    const mountedRef = useRef(true);

    const scrollY = useRef(new Animated.Value(0)).current;
    
    const HEADER_HEIGHT = Platform.OS === "android" ? 240 : 280;    
    

    const getData = async () => {
        setIsLoading(true)
        await axios.get(findEventByArt + artistdetail.artist_id)
        .then((response) => {
            if (!mountedRef.current) return null
            setEvent(response.data)
            setIsLoading(false)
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



    function renderHeaderBar() {
        return(
            <View
            style={styles.mCover}
            >
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}   
                        style={styles.headIcon} 
                    >
                        <MaterialIcons name="keyboard-arrow-left" size={28} color='white'/>
                    </TouchableOpacity>
            </View>
        )
    }


    function renderArtistDeatils() {
        return (
            <View>
                    <View                            
                        style={styles.aName}
                    >
                                <TextBold 
                                    style={styles.aNameSz}
                                >
                                    {artistdetail.artist_name}
                                </TextBold>
                    </View>

                    <View
                        style={styles.ImgSticky}
                    >
                        
                            {/* Background Image */}  
                            <Animated.Image 
                                source={{ uri: artistban + '/' + artistdetail.artist_image }}
                                resizeMode="cover"                
                                style={{
                                    width: '130%',
                                    height: HEADER_HEIGHT,
                                    transform: [
                                        {
                                            translateY: scrollY.interpolate({
                                                inputRange: [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
                                                outputRange: [-HEADER_HEIGHT / 2, 0, HEADER_HEIGHT * 0.75]
                                            })
                                        },
                                        {
                                            scale: scrollY.interpolate({
                                                inputRange: [-HEADER_HEIGHT, 0, HEADER_HEIGHT],
                                                outputRange: [2, 1, 0.75]                            
                                            })
                                        }
                                    ]
                                }}
                            />
                            <View style={styles.overlay} />

                    </View>

                    <View style={styles.mHeadBg}>
                        <View style={styles.mHeadCover} >
                            <View  style={styles.headCover} >
                                <View
                                    style={styles.w85}
                                >
                                    <TextBold
                                        style={styles.txtM}
                                    >
                                        Upcoming Events with {artistdetail.artist_name}
                                    </TextBold>
                                    <TextSemibold
                                        style={styles.txtSub}
                                    >
                                        {artistdetail.artist_category}
                                    </TextSemibold>
                                </View>

                                { artistdetail.sound_statue == 'active' ?
                                    (
                                        <TouchableOpacity
                                            style={styles.soundIcon}
                                        >
                                            <AntDesign name="sound" size={20} color={colours.darkPurple} />
                                        </TouchableOpacity>
                                    ) :
                                    (
                                        <Image 
                                            source={icons.user1}
                                            style={styles.labelIcon}
                                        />
                                    )
                                }
                            </View>
                        </View>
                    </View>

        </View>
        )
    }

    const EmptyListMessage = () => {
        return (
            <View style={styles.eMsg}>
                <Image 
                    source={icons.noData}
                    resizeMode="contain"
                    style={{
                        width: 130
                    }}
                />
                <TextSemibold>No Events Available.</TextSemibold>
            </View>
        ); 
    };

    function renderEventArtist(){
        return (
            <View
                style={styles.bgColor}
            >
                     { isLoading ? (
                        <ActivityIndicator visible={true} />
                     ) :
                            <FlatList 
                                data = {eventData}
                                listKey="event-list"  
                                keyExtractor={item => item.id}
                                showsVerticalScrollIndicator = {false}  
                                renderItem={({item}) => {
                                    return (
                                        <View
                                            style={styles.mainCover}
                                        >
                                            <TouchableOpacity
                                                onPress={ () => navigation.navigate ('EventDetails', {eventdetail:  item.event}) }
                                            >
                                                <CardItem 
                                                    eimage={item.event_image}
                                                    title={item.event_name}
                                                    subtitle={item.venue_name}
                                                    day={item.start_date}
                                                    month={item.start_date}
                                                    stime={item.start_time }
                                                    etime={item.end_time}
                                                    sticket={item.ticket_statue}
                                                />

                                            </TouchableOpacity>
                                        </View>

                                    )
                                }}
                                ItemSeparatorComponent={ () => 
                                    <View style={styles.mH}>
                                        <View style={styles.line} />
                                    </View> 
                                }    
                                ListEmptyComponent={EmptyListMessage}               
                            />
                    }
            </View>
        )
    }

    return (
        <View style={styles.container}>

            <Animated.FlatList 
                data = {artistdetail.eventData}
                keyExtractor={item => item.id}
                showsVerticalScrollIndicator = {false}    
                ListEmptyComponent={
                    <View>
                        {/* --------- Artist Deatils --------- */}
                        {renderArtistDeatils()}

                        {/* --------- Event Under Artist --------- */}
                        {renderEventArtist()}
                    </View>
                }     
                scrollEventThrottle={16}
                onScroll={Animated.event([
                    { nativeEvent: { contentOffset: { y: scrollY } } }
                ], {useNativeDriver: true})}
                renderItem={({ item }) => (
                        <View></View>

                )}
                ListFooterComponent={
                    <View />                    
                }
            />

            {/* ------ Header Bar------ */}
            {renderHeaderBar()}

            <StatusBar style="auto" />   
        </View>
    )
}

export default ArtistDetails

